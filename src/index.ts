import { App }  from "@slack/bolt";
import { config } from "dotenv";
import { ServerResponse } from "http";
import { BlockList } from "net";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID!) {
            const messages = [
                "I hope you brought pizza but I don't really care because I'm a chair and I don't eat pizza",
                "Fell free to explode what this channel has to offer",
                "You might want to check in your walls",
            ];
            let msg = messages[Math.floor(Math.random()*messages.length)];
            await say(`hello <@${event.user}>! ${msg}`);
            await say(`oui`);
        }
    }) ;


    app.message('Fisseau', async ({ message, say }) => {
        if (message.channel === process.env.CHANNEL_ID!) {
          await say('Oh non');
        }
    });


    app.command('/jolly', async ({ command, ack, respond }) => {
        await ack();

        await respond({
            response_type: 'in_channel',
            blocks: [{"type":"rich_text","elements":[{"type":"rich_text_section","elements":[{"type":"text","text":"Launching missiles..."}]}]},{"type":"actions","elements":[{"type":"button","text":{"type":"plain_text","text":"Wait no you said you weren't going to","emoji":true},"value":"No","action_id":"wow"}]}],
        });
    });
    
    app.action('wow', async ({ ack, respond }) => {
        await ack();
        await respond({
            response_type: 'in_channel',
            replace_original: false,
            blocks:[{"type":"image","image_url":"https://cdn.hackclub.com/01a28c1d-7d8d-75f2-8ecb-505dd60c38d1/a93092317e283200a4ccb5f98d1a1574.jpg","alt_text":"santa"}]
        });
    });


    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack Bot is running!')
})();