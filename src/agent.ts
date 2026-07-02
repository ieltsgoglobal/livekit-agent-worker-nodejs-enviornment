import { inference, voice } from '@livekit/agents';
import { study_abroabd_counselor_tools, study_abroabd_counselor_general_prompt } from './agents-configs/study-abroad-counselor';
import { ielts_speaking_partner_prompt } from './agents-configs/ielts-speaking-partner';

export type AgentType = 'study-abroad-counselor' | 'ielts-speaking-partner';

export const AGENT_PROMPTS: Record<AgentType, string> = {
  'study-abroad-counselor': study_abroabd_counselor_general_prompt,
  'ielts-speaking-partner': ielts_speaking_partner_prompt,
};

export class Agent extends voice.Agent {
  constructor(agentType: AgentType) {
    super({
      instructions: AGENT_PROMPTS[agentType],

      llm: new inference.LLM({ model: 'openai/gpt-5.2-chat-latest' }),

      ...(agentType === 'study-abroad-counselor' ? { tools: study_abroabd_counselor_tools } : {}), // adds study-abroad counselor tools on runtime

      // To add tools, specify `tools` in the constructor.
      // Here's an example that adds a simple weather tool.
      // You also have to add `import { llm } from '@livekit/agents' and `import { z } from 'zod'` to the top of this file
      // tools: {
      //   getWeather: llm.tool({
      //     description: dedent`
      //       Use this tool to look up current weather information in the given location.
      //
      //       If the location is not supported by the weather service, the tool will indicate this.
      //       You must tell the user the location's weather is unavailable.
      //     `,
      //     parameters: z.object({
      //       location: z
      //         .string()
      //         .describe('The location to look up weather information for (e.g. city name)'),
      //     }),
      //     execute: async ({ location }) => {
      //       console.log(`Looking up weather for ${location}`);
      //
      //       return 'sunny with a temperature of 70 degrees.';
      //     },
      //   }),
      // },
    });
  }
}
