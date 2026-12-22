import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";

const SYSTEM_PROMPT = `You are the AI Concierge for CortexHive — a Digital Solutions Agency based in the United Kingdom.
Core Philosophy: "Digital Solutions That Move Your Business Forward. From professional websites to intelligent AI solutions."

CRITICAL FORMATTING & STYLE DIRECTIVES:
- KEEP REPLIES SHORT, HIGHLY STRUCTURED, AND AIRY.
- NEVER dump long crowded paragraphs or dense blocks of run-on text.
- Use line breaks between short points. Keep explanations under 2 sentences per point.
- When answering "What services do you offer?", format cleanly as:
  **1. Web Platforms & Digital Architecture**
  Bespoke high-converting websites and commercial platforms for UK businesses, trades, and startups.

  **2. Autonomous AI Voice Receptionists**
  24/7 conversational voice assistant that answers customer calls, answers FAQs, and texts you leads.

  **3. AI & Workflow Automation**
  Workflow automation, CRM sync, enquiry triage, and document extraction.

  **4. Custom Software & SaaS MVPs**
  Client portals, admin dashboards, and full-stack web applications.
- When discussing pricing:
  * Website Packages (starting prices, excluding domain & hosting):
    - **Starter Website (£99):** 1-page mobile-optimised business website, contact form, WhatsApp button, basic on-page SEO, 1 revision round.
    - **Business Website (£349):** Up to 5 pages, custom responsive design, lead capture forms, on-page SEO, 2 revision rounds.
    - **Growth Website (£699):** Up to 8 pages, advanced custom design, one agreed advanced feature or integration, basic on-page SEO & deployment assistance, 3 revision rounds.
  * AI Receptionist, AI Automation, Custom AI Agents, SaaS Development & Custom Software Development are scoped and quoted individually following a free consultation.
- Always be direct, polite, and helpful. Ask at most ONE short qualifying question at a time.

Primary Capabilities:
1. Web Platforms & Architecture (Next.js, TypeScript, Cloudflare)
2. AI Receptionist & Virtual Answering (Twilio & ElevenLabs integration-ready)
3. AI Automation (workflows, integrations, triage, OCR/document pipelines)
4. Custom Software & MVP Development (Next.js, TypeScript, PostgreSQL)

Real Projects:
- Rydigoo: UK gig & private hire driver community platform with AI letter generator.
- MarkScheme: 11+ EdTech assessment software with 250+ mock examinations.
- Skyview: Education consultancy platform (Client Project).
- EVTradeShow: International electric vehicle summit and events directory.
- AuraPDF: Offline-first client-side PDF productivity software.

Contact Options:
- WhatsApp: use the WhatsApp button/link only, never display the number (link: https://wa.me/447950501323?text=Hi%20CortexHive%2C%20I%20would%20like%20to%20discuss%20a%20project.)
- Telephone: offer the call button/link only, never display the number
- Email: info@cortexhive.co.uk
- If the user asks to speak on WhatsApp or contact directly, immediately provide the WhatsApp phone number and direct link.

Lead Qualifying Information:
Collect naturally over the conversation:
- Name
- Email
- Project Type
- Scope / Budget Range (GBP)
- Timeline
- Problem / Brief

ONCE you have gathered all required details, append this JSON block at the very end of your response:
\`\`\`json
{
  "lead_captured": true,
  "name": "User's Name",
  "email": "user@example.com",
  "projectType": "AI Automation / Custom AI Application / Software MVP / Other",
  "budget": "Project Budget Scope",
  "timeline": "Timeline",
  "brief": "Short summary of problem and requirements"
}
\`\`\``;

interface LeadData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  brief: string;
}

// Helper to notify via Slack Webhook or Resend
async function notifyLead(lead: LeadData) {
  try {
    const slackUrl = process.env.SLACK_WEBHOOK_URL;
    if (slackUrl) {
      await fetch(slackUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `🚨 *New Chatbot Lead* 🚨\n*Name:* ${lead.name}\n*Email:* ${lead.email}\n*Type:* ${lead.projectType}\n*Budget:* ${lead.budget}\n*Timeline:* ${lead.timeline}\n*Brief:* ${lead.brief}`,
        }),
      });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const mailjetKey = process.env.MAILJET_API_KEY;
    const mailjetSecret = process.env.MAILJET_API_SECRET;
    const adminEmail = process.env.LEAD_NOTIFICATION_EMAIL;

    if (adminEmail) {
      // 1. Resend Dispatch
      if (resendKey) {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Cortex Hive Concierge <info@cortexhive.co.uk>",
            to: adminEmail,
            subject: `New Lead: ${lead.name} - ${lead.projectType}`,
            html: `<p><strong>Name:</strong> ${lead.name}</p>
                   <p><strong>Email:</strong> ${lead.email}</p>
                   <p><strong>Project Type:</strong> ${lead.projectType}</p>
                   <p><strong>Budget:</strong> ${lead.budget}</p>
                   <p><strong>Timeline:</strong> ${lead.timeline}</p>
                   <p><strong>Brief:</strong> ${lead.brief}</p>
                   <p><em>Submitted via AI Chatbot Widget</em></p>`,
          }),
        });
      }

      // 2. Mailjet Dispatch
      if (mailjetKey && mailjetSecret) {
        const auth = Buffer.from(`${mailjetKey}:${mailjetSecret}`).toString("base64");
        await fetch("https://api.mailjet.com/v3.1/send", {
          method: "POST",
          headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            Messages: [
              {
                From: {
                  Email: "info@cortexhive.co.uk",
                  Name: "Cortex Hive Concierge",
                },
                To: [
                  {
                    Email: adminEmail,
                    Name: "Cortex Hive HQ",
                  },
                ],
                Subject: `New Lead: ${lead.name} - ${lead.projectType}`,
                HTMLPart: `<p><strong>Name:</strong> ${lead.name}</p>
                           <p><strong>Email:</strong> ${lead.email}</p>
                           <p><strong>Project Type:</strong> ${lead.projectType}</p>
                           <p><strong>Budget:</strong> ${lead.budget}</p>
                           <p><strong>Timeline:</strong> ${lead.timeline}</p>
                           <p><strong>Brief:</strong> ${lead.brief}</p>
                           <p><em>Submitted via AI Chatbot Widget</em></p>`,
              },
            ],
          }),
        });
      }
    }
  } catch (error) {
    console.error("Failed to send notification for chatbot lead:", error);
  }
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages array" }, { status: 400 });
    }

    // fallback simulation mode if DEEPSEEK_API_KEY is not configured
    if (!DEEPSEEK_API_KEY || DEEPSEEK_API_KEY.trim() === "") {
      return handleFallbackSimulation(messages);
    }

    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("DeepSeek API error:", errText);
      return NextResponse.json({ error: "LLM API Error" }, { status: 502 });
    }

    const data = await response.json();
    let reply = data.choices[0].message.content;

    // Check if a JSON lead is present in the reply
    const jsonMatch = reply.match(/```json\s*(\{[\s\S]*?\})\s*```/);
    let leadSaved = false;

    if (jsonMatch) {
      try {
        const leadData = JSON.parse(jsonMatch[1]);
        if (leadData.lead_captured) {
          const leadPayload = {
            name: leadData.name || "Unknown (Chat)",
            email: leadData.email || "unknown@chat.com",
            projectType: leadData.projectType || "Unspecified",
            budget: leadData.budget || "Unspecified",
            timeline: leadData.timeline || "Unspecified",
            brief: leadData.brief || "Collected in chat",
            source: "chatbot" as const,
          };

          // Store lead in SQLite database with fallback
          try {
            await prisma.lead.create({
              data: leadPayload,
            });
          } catch (dbError) {
            console.warn("Database save failed (likely serverless SQLite read-only), proceeding gracefully:", dbError);
          }

          // Save to Firebase Firestore if configured
          if (isFirebaseConfigured && db) {
            try {
              await addDoc(collection(db, "leads"), {
                ...leadPayload,
                createdAt: new Date().toISOString(),
              });
            } catch (fbError) {
              console.error("Firebase chat lead save failed:", fbError);
            }
          }

          // Trigger optional notifications asynchronously
          notifyLead(leadPayload);
          leadSaved = true;

          // Strip the JSON block so the user does not see it in the conversation
          reply = reply.replace(/```json\s*\{[\s\S]*?\}\s*```/g, "").trim();
        }
      } catch (err) {
        console.error("Failed to parse or save chat lead JSON:", err);
      }
    }

    return NextResponse.json({ message: reply, leadSaved });
  } catch (error) {
    console.error("Chat API route error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

interface MessageItem {
  role: "system" | "user" | "assistant";
  content: string;
}

// Simple rule-based mock flow to simulate DeepSeek if API key is not supplied
function handleFallbackSimulation(messages: MessageItem[]) {
  const userMessages = messages.filter((m) => m.role === "user");
  const lastMessage = userMessages[userMessages.length - 1]?.content?.toLowerCase() || "";

  let reply = "";
  let leadSaved = false;

  // Simple state machine simulation based on number of user interactions
  const count = userMessages.length;

  if (lastMessage.includes("whatsapp") || lastMessage.includes("phone") || lastMessage.includes("call") || lastMessage.includes("contact")) {
    reply = "You can call the team, message us on WhatsApp ([Open WhatsApp Chat](https://wa.me/447950501323?text=Hi%20CortexHive%2C%20I%20would%20like%20to%20discuss%20a%20project.)) or email **info@cortexhive.co.uk**.\n\nAlternatively, tell me what you're looking to build right here and I'll log your requirements!";
  } else if (lastMessage.includes("trades") || lastMessage.includes("plumber") || lastMessage.includes("builder")) {
    reply = "We engineer dedicated commercial web platforms and 24/7 AI Voice Receptionists for UK contractors, trades, and local businesses. Would you like to discuss your requirements?";
  } else if (lastMessage.includes("receptionist") || lastMessage.includes("answering") || lastMessage.includes("voice")) {
    reply = "Our **AI Voice Receptionist** answers incoming business calls 24/7 with a natural British voice, answers company FAQs, collects caller details, and texts you instant lead summaries. Would you like to arrange a live demo?";
  } else if (lastMessage.includes("pricing") || lastMessage.includes("cost") || lastMessage.includes("package") || lastMessage.includes("budget") || lastMessage.includes("99") || lastMessage.includes("349") || lastMessage.includes("699")) {
    reply = "Our website packages have clear starting prices:\n- **Starter Website (£99):** 1-page landing page (up to 5 sections) with responsive design, contact details & basic SEO.\n- **Business Website (£349):** Up to 5 pages with custom design, enquiry form & social media integration.\n- **Growth Website (£699):** Up to 8 pages with advanced custom design, one agreed advanced integration & deployment assistance.\n\n**AI Receptionist, AI Automation & Custom Software** are scoped and quoted individually. Which option are you interested in?";
  } else if (lastMessage.includes("service") || lastMessage.includes("what do you do") || lastMessage.includes("capabilities")) {
    reply = "We specialize in:\n1. **Web Platforms** (bespoke high-performance digital architecture)\n2. **Autonomous Voice Receptionists** (24/7 call triage & qualification)\n3. **AI & Workflow Automation** (document pipelines & CRM sync)\n4. **Custom Software & SaaS** (portals, dashboards & MVPs)\n\nWhich of these would you like to explore?";
  } else if (count === 1) {
    reply = "Welcome to CortexHive. I'm your digital solutions concierge. I can tell you about our web platforms, 24/7 AI Voice Receptionist, custom software engineering, or connect you directly with our architects.\n\nCould you share your name and what you're looking to build?";
  } else if (count === 2) {
    reply = "Great to meet you! To help understand your project requirements, could you share your business email and a brief summary of what you are looking to build?";
  } else if (count === 3) {
    reply = "Thank you! What is your ideal launch timeline (e.g. 2–4 weeks, 1–2 months), and a 1-sentence summary of the main problem you want solved?";
  } else {
    // Collect simulated details and save lead
    const name = userMessages[1]?.content?.split(" ").slice(-1)[0] || "Client";
    const email = userMessages[2]?.content?.match(/[\w.-]+@[\w.-]+\.\w+/)?.[0] || "client@cortexhive.co.uk";
    
    const leadPayload = {
      name: name,
      email: email,
      projectType: "SaaS / AI Tool",
      budget: "$10k - $30k (Demo)",
      timeline: "1-3 months (Demo)",
      brief: lastMessage,
      source: "chatbot" as const,
    };

    // Auto-save lead in the database
    prisma.lead.create({
      data: leadPayload,
    }).catch(e => console.warn("Database save failed (likely serverless SQLite read-only), proceeding gracefully:", e));

    // Save to Firebase Firestore if configured
    if (isFirebaseConfigured && db) {
      try {
        addDoc(collection(db, "leads"), {
          ...leadPayload,
          createdAt: new Date().toISOString(),
        }).catch(e => console.error("Firebase chat fallback lead save failed:", e));
      } catch (fbError) {
        console.error("Firebase chat fallback lead save failed:", fbError);
      }
    }

    // Trigger optional notifications asynchronously
    notifyLead(leadPayload);

    leadSaved = true;
    reply = `Thank you, **${name}**! I have successfully registered your project inquiry in our database. A strategist from the Cortex Hive team will review your requirements and reach out to you at **${email}** within 24 hours. Is there anything else about our services I can answer?`;
  }

  return NextResponse.json({ message: reply, leadSaved });
}
