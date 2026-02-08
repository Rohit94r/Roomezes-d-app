import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

serve(async (req) => {
  try {
    const { orderId } = await req.json();

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch order details with related data
    const { data: order, error } = await supabase
      .from("orders")
      .select(`
        *,
        canteens (name, owner_phone),
        users (name, phone)
      `)
      .eq("id", orderId)
      .single();

    if (error) throw error;

    // Prepare WhatsApp message
    const message = `🔔 *New Order Alert*

Order ID: #${orderId.slice(0, 8)}
Customer: ${order.users.name}
Phone: ${order.users.phone}
Amount: ₹${order.total_amount}
Time: ${new Date().toLocaleString("en-IN")}

Please prepare the order.`;

    // Send WhatsApp message
    // Option 1: Using Twilio
    const twilioSid = Deno.env.get("TWILIO_ACCOUNT_SID");
    const twilioToken = Deno.env.get("TWILIO_AUTH_TOKEN");
    const twilioWhatsApp = Deno.env.get("TWILIO_WHATSAPP_NUMBER");

    if (twilioSid && twilioToken) {
      const response = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${btoa(`${twilioSid}:${twilioToken}`)}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            From: `whatsapp:${twilioWhatsApp}`,
            To: `whatsapp:${order.canteens.owner_phone}`,
            Body: message,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send WhatsApp message");
      }
    }

    // Option 2: Using WhatsApp Business API
    // Implement your WhatsApp Business API integration here

    return new Response(
      JSON.stringify({ success: true, message: "Notification sent" }),
      {
        headers: { "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        headers: { "Content-Type": "application/json" },
        status: 400,
      }
    );
  }
});
