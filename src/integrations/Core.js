// Mock integration for LLM functionality
// In the original platform, this would call an AI backend

export async function InvokeLLM({ prompt, response_json_schema, add_context_from_internet }) {
  // Simulate AI response delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Return mock responses based on prompt content
  if (prompt.toLowerCase().includes('announcement')) {
    return {
      response: "Here's a suggested announcement:\n\n**Club Meeting Reminder**\n\nDon't forget our weekly meeting this Thursday at 3:30 PM in Room 204. We'll be discussing upcoming events and new project ideas. All members are welcome to bring suggestions!\n\nSee you there!"
    };
  }

  if (prompt.toLowerCase().includes('event')) {
    return {
      response: "Here are some event ideas for your club:\n\n1. **Workshop Series** - Host skill-building workshops\n2. **Guest Speaker** - Invite professionals from the field\n3. **Community Service Day** - Organize a volunteer event\n4. **Social Mixer** - Plan a fun bonding activity\n5. **Competition Prep** - Practice sessions for upcoming competitions"
    };
  }

  if (prompt.toLowerCase().includes('budget')) {
    return {
      response: "Budget planning suggestions:\n\n- **Equipment**: Allocate 40% for necessary supplies\n- **Events**: Reserve 30% for event costs\n- **Marketing**: Set aside 15% for promotional materials\n- **Emergency Fund**: Keep 15% for unexpected expenses\n\nRemember to track all expenses and keep receipts!"
    };
  }

  // Default response
  return {
    response: "I'm an AI assistant for ClubHub. I can help you with:\n\n- Writing announcements\n- Planning events\n- Budget suggestions\n- Club management tips\n\nHow can I assist you today?"
  };
}
