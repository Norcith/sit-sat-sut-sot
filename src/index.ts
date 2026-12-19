import { App }  from "@slack/bolt";
import { config } from "dotenv";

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

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack Bot is running!')
})();