import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { moduleType, region, inputs } = await req.json();

    // Validate inputs
    if (!moduleType || !region || !inputs) {
      throw new Error('Missing required parameters');
    }

    // Get the authorization header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    // Create Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: {
        headers: { Authorization: authHeader },
      },
    });

    // Get user from token
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      throw new Error('Unauthorized');
    }

    // TODO: Replace this with actual API call to your deployed ML models
    // For now, this is a placeholder that simulates ML API response
    
    // This is where you'll add your Python ML API endpoint
    // Example:
    // const ML_API_URL = Deno.env.get('ML_API_URL');
    // const response = await fetch(`${ML_API_URL}/${moduleType}`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ inputs, region })
    // });
    // const mlResult = await response.json();

    // Mock response for demonstration
    const mockResults = {
      crop: {
        result: inputs.N > 50 ? 'Rice' : 'Wheat',
        confidence: 92.5,
        explanation: `Based on soil nitrogen levels (${inputs.N}), phosphorus (${inputs.P}), and potassium (${inputs.K}), along with temperature (${inputs.temperature}°C) and pH (${inputs.ph}), this crop is recommended for ${region} region.`
      },
      yield: {
        result: `${(inputs.N * 0.5 + inputs.P * 0.3 + inputs.K * 0.2).toFixed(2)} kg/hectare`,
        confidence: 88.3,
        explanation: `Predicted yield is calculated based on nutrient levels, temperature (${inputs.temperature}°C), humidity (${inputs.humidity}%), and rainfall (${inputs.rainfall}mm) in ${region}.`
      },
      fertilizer: {
        result: inputs.N < 40 ? 'Urea' : 'DAP',
        confidence: 90.7,
        explanation: `Based on current NPK levels (N:${inputs.N}, P:${inputs.P}, K:${inputs.K}) and soil pH (${inputs.ph}), this fertilizer will optimize crop growth in ${region}.`
      }
    };

    const result = mockResults[moduleType as keyof typeof mockResults] || {
      result: 'Unknown',
      confidence: 0,
      explanation: 'Invalid module type'
    };

    console.log(`Prediction for ${moduleType} in ${region}:`, result);

    return new Response(
      JSON.stringify(result),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error in predict function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
