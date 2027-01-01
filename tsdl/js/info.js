import { html, link } from './html.js';
import { tier } from './rows.js';

const updated = html`<p class="soft">Last updated December 30, 2026</p>`;

export const info = {
    rules: ({ config }) => html`<div class="wrap text"><h1>How the list works</h1>
        <h2>Which list a level goes on</h2>
        <ul><li><a href="#list">Rated levels:</a> any star rated level one of us beats, demon or not. The first of us to beat it is its verifier here.</li>
        <li><a href="#made">Our levels:</a> any level that is not star rated, made by someone on the list, once it is verified.
            If it gets star rated, it moves to the rated list.</li>
        <li><a href="#plus">Our levels +:</a> any other level that is not star rated. Find one made by anyone and beat it.
            The first of us to beat it is its verifier here.</li></ul>
        <h2>Getting on it</h2>
        <p>You need <a href="#mod">our mod</a>, and the run has to be from December 23, 2026 or later. <a href="#submit">See what to send</a></p>
        <h2>Points</h2>
        <p>Harder levels sit higher and give more. Each list has its own <a href="#leaderboard">leaderboard</a>, and the combined one counts rated levels and our levels.
            Our levels + only counts on its own leaderboard.</p>
        <table><thead><tr><th scope="col">Difficulty</th><th scope="col" class="num">Points</th></tr></thead><tbody>${Object.entries(config.points).map(
            ([name, [low, high]]) => html`<tr><td>${tier({ difficulty: name })}</td><td class="num">${high ? `${low} to ${high}` : 'None'}</td></tr>`,
        )}</tbody></table>
        <h2>Legacy</h2>
        <p>Only the top ${config.mainSize} of each list give points.
            Levels pushed to #${config.mainSize + 1} or lower stay listed with their records.</p></div>`,
    submit: ({ config }) => html`<div class="wrap text"><h1>Submit a record</h1>
        <p>Beat or verified a level? Fill in the form with your screenshot. Once it is checked, it goes on the right list.</p>
        <a class="main" href="${link(config.form)}" target="_blank" rel="noopener">Open the form</a>
        <p class="soft">Can't submit? Ask for help in the <a href="https://discord.gg/q48wmy5W4k">TSDL Discord</a>.</p>
        <h2>Four rules to be on the list</h2>
        <ul><li><b>Have the mod.</b> You need the <a href="#mod">Talking Sim Demonlist mod</a> installed in Geometry Dash.</li>
        <li><b>New runs only.</b> Beat the level on or after December 23, 2026, the day the list was made. Older completions do not count,
            but you can beat the level again.</li>
        <li><b>Play at 60 Hz or higher.</b> Runs with a refresh rate or FPS below 60 do not count.</li>
        <li><b>Send a clip.</b> Upload the video in the form, up to 1 GB, or paste a link anyone can watch.
            If you really can't send one, the run file our mod saves on PC works as a last resort.</li></ul>
        <h2>Which list it goes on</h2>
        <ul><li><b>Rated levels:</b> any star rated level you beat, demon or not.</li>
        <li><b>Our levels:</b> any level that is not star rated, made by someone on the list.</li>
        <li><b>Our levels +:</b> any other level that is not star rated, made by anyone.</li></ul>
        <p>Platformer levels do not count on any list.</p>
        <h2>What to send</h2>
        <ul><li>Your GD username</li><li>The level name and ID</li><li>Your percent, and the day you beat it</li>
        <li>A screenshot of the end screen, or of your new best if it is under 100%, taken right after the run</li>
        <li>A clip of the run, or your run file if a clip is not possible</li>
        <li>Your refresh rate, and whether you played on a phone</li></ul>
        <h2>What counts</h2>
        <ul><li>No hacks. Raising your FPS is fine.</li>
        <li>Play the exact level ID shown on the list, unmodified, with no secret or bug routes.</li>
        <li>The screenshot should show the level name or the percent clearly. Crop out anything private.</li>
        <li>Runs under 100% count when they meet the percent shown on the level.</li></ul></div>`,
    mod: ({ config }) => html`<div class="wrap text"><h1>See the list inside Geometry Dash</h1>
        <p>Our mod adds an auto face above the News button. Press it to see all three lists,
            the leaderboards, every previous top 1 and everyone's screenshots without leaving the game.
            It also shows TSDL ranks and points on player profiles and level pages, and lets you vote on where levels belong.</p>
        <a class="main" href="download/shaksesin.tsdl.geode" download>Download the mod</a>
        <p class="soft">Version ${config.mod}, 0.9 MB. For Windows and Android with Geometry Dash 2.2091. It does not work on Mac or iPhone.</p>
        <h2>How to install it</h2>
        <ol><li>Get <a href="https://geode-sdk.org/install/" target="_blank" rel="noopener">Geode</a> if you don't have it.
            It is the free mod loader the mod runs on.</li>
        <li>Open Geometry Dash and press the Geode button in the main menu.</li>
        <li>Open the <b>Download</b> tab, search for <b>Argon</b> and install it. Our mod does not start without it.</li>
        <li>Download our mod with the button on this page.</li>
        <li>Back in the Geode menu, press the settings button in the bottom left corner, then <b>Install From File</b>.</li>
        <li>Pick <b>shaksesin.tsdl.geode</b> from your downloads and restart the game.</li></ol>
        <h2>Voting</h2>
        <p>Press Vote on any level in Our levels or Our levels + and move it to the spot you think it belongs. Results stay hidden until you vote,
            and show once a level has 5 votes. Votes help us decide, but levels only move after we check them.</p>
        <p>Players on the list can vote on every level there, and creators can vote on their own levels even if they are not on the list yet.
            Each GD account gets one vote per level and can use each spot once per list, so you can only pick one #1. <a href="https://geode-sdk.org/mods/dankmeme.argon" target="_blank" rel="noopener">Argon</a> checks that the account is yours,
            and the mod asks you before that happens. Argon can replace the custom text on your GD profile, or post a comment and then delete it. It never sends your password.
            <a href="#privacy">What a vote saves</a></p>
        <h2>What it records</h2>
        <p>When you beat a level in normal mode, or get a new best of 50% or more, the mod saves a run file on your device:
            the level, your percent, your GD username, your path, your clicks and how fast the game ran.
            The folder button in the mod opens the folder it is in. The mod never sends it. On PC you can drag it into the form if you can't send a clip.</p>
        <h2>What it does online</h2>
        <p>It downloads the lists from this site every 30 seconds while the game is open, and pictures when you look at them. It sends nothing about you unless you use voting.
            Your game compares the list with the last one it saw to notify you about new levels, moves, swaps, a new top 1 and your own accepted records.
            The gear button in the mod lets you pick which ones you get, or turn them off.</p>
        <h2>Staff</h2>
        <p>Need help or have a question? Message any of us on Discord.</p>
        <ul>${Object.entries(config.staff).map(([title, names]) => html`<li><b>${title}:</b> ${names.map((name) => `@${name}`).join(', ')}</li>`)}</ul></div>`,
    privacy: () => html`<div class="wrap text"><h1>Privacy policy</h1>${updated}
        <p>This is a small fan site run by the <a href="https://discord.gg/q48wmy5W4k">TSDL Discord</a>. It has no accounts, ads or tracking.</p>
        <h2>What the site shows</h2>
        <p>GD usernames, records, screenshots and the path a player took, all from records players sent in.</p>
        <h2>When you send in a record</h2>
        <p>We get what you put in the form, and a list mod can see the email you signed in to Google with. Your email never goes on the site, and we only use your answers for the list.
            <a href="https://policies.google.com/privacy">Google's privacy policy</a> covers how Google handles them.</p>
        <h2>When you vote in the mod</h2>
        <p>We save your GD username, account ID, the level, the spot you picked and the date in a private Google Sheet. Other players see the votes, but not who voted.
            <a href="https://argon.globed.dev">Argon</a> checks that the GD account is yours. We never get your password. Press Remove on your vote to delete it.</p>
        <h2>On your device</h2>
        <p>Your dark mode choice and roulette run stay in your browser. The site loads nothing from other companies, but its host can keep basic server logs.</p>
        <p>Want something of yours taken down? Ask a list mod in the TSDL Discord.</p></div>`,
    terms: () => html`<div class="wrap text"><h1>Terms of service</h1>${updated}
        <p>By using this site you agree to these terms.</p>
        <ul><li>The list is made for fun. Levels are placed by our difficulty rater, which can be wrong, and placements can change.</li>
        <li>Only send in runs that are your own and real. Faked records are removed.</li>
        <li>Vote with your own GD account, once per level. Votes from fake accounts are removed.</li>
        <li>Levels, screenshots and names belong to the people who made them.</li>
        <li>The site is provided as it is, with no promise that it is always online or free of mistakes.</li>
        <li>Geometry Dash belongs to RobTop Games, which does not run or endorse this site.</li>
        <li>Virginia law applies to these terms.</li></ul></div>`,
    refunds: () => html`<div class="wrap text"><h1>Refund policy</h1>${updated}
        <p>Nothing is sold on this site and we take no payments, so there is nothing to refund.
            Anyone asking you to pay for a spot on the list is not us.</p></div>`,
    cookies: () => html`<div class="wrap text"><h1>Cookie policy</h1>${updated}
        <p>We set no cookies of our own. The site saves two things in your browser until you clear them:</p>
        <table><thead><tr><th scope="col">Name</th><th scope="col">What it does</th></tr></thead><tbody>
        <tr><td>tsdl-theme</td><td>Remembers light or dark mode</td></tr>
        <tr><td>tsdl-roulette</td><td>Keeps your roulette run</td></tr></tbody></table>
        <p>No ads, trackers or embedded videos, so there is nothing to accept or reject.</p></div>`,
};

export const lost = () => html`<div class="wrap text"><h1>Nothing here</h1><p>That link does not match a level, player or page.
    It may have been renamed or removed.</p><a class="main" href="#list">Go to the list</a></div>`;
