import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { origin, destination, cargoWeight, cargoDimensions, freightType, serviceLevel, accessorials } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const prompt = `You are an expert freight shipping and logistics analyst. Generate a comprehensive freight quote estimate and shipping guide based on the following inputs:

**Shipment Information:**
- Origin: ${origin}
- Destination: ${destination}
- Cargo Weight: ${cargoWeight}
- Cargo Dimensions: ${cargoDimensions}
- Freight Type: ${freightType}
- Service Level: ${serviceLevel}
- Accessorials / Special Services: ${accessorials}

Generate a detailed report with:

## 🚛 Freight Quote Estimate
Provide a detailed freight cost estimate including:
- Base freight rate (per mile or per hundredweight)
- Estimated total cost range (low–high estimate)
- Fuel surcharge estimate
- FAK (Freight All Kinds) classification if applicable
- Dimensional weight vs actual weight comparison
- **Total Estimated Freight Cost**

## ⏱️ Transit Time Estimate
- Estimated transit time by service level
- Day-of-week pickup/delivery estimates
- Weekend delivery availability
- Seasonal adjustments (holidays, weather)

## 🏢 Carrier Recommendation
Suggest appropriate carriers based on the shipment:
- Recommended primary carrier
- Alternative carriers
- Why each is suited for this shipment
- LTL vs FTL vs parcel recommendation

## 🛡️ Insurance & Liability Notes
- Basic carrier liability coverage
- Additional insurance options
- Declared value options
- Shipper's legal liability

## 📖 Freight Terms Glossary
Define key freight/shipping terms relevant to this quote:
- FOB, Freight Collect, Freight Prepaid
- Bill of Lading (BOL)
- NMFC codes, Class
- Liftgate, Inside Pickup/Delivery
- Residential vs Commercial
- Accessorial charges
- Bill-to-party

Format everything clearly with markdown tables, organized sections, and glossary lists.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    return NextResponse.json({ report: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
