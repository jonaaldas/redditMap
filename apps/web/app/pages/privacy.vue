<script setup lang="ts">
useHead({ title: 'Maps of Places Privacy Policy' });
</script>

<template>
  <PolicyDocument>
    <h1>Maps of Places Privacy Policy</h1>
    <p><time datetime="2026-12-05">Last updated December 5, 2026</time></p>
    <p>Maps of Places reads community discussions to identify venues and display them on a map. The locations come from the city settings and the places mentioned in those discussions. The app does not request your device location.</p>
    <h2>Community content</h2>
    <p>The app processes new posts and can scan top posts and their comments when installed or when a moderator requests a scan. A moderator can also import discussions from another community for a demo. Matching pins and diagnostic excerpts from an import can be available in the destination community.</p>
    <p>The app reads the post or comment ID, title (the parent post title for a comment), body text, source link, score, creation time and, for posts, comment count. A source link can lead readers to the author. Text that someone includes in a discussion or moderator prompt can itself contain identifying information.</p>
    <h2>What leaves the app server</h2>
    <table>
      <thead>
        <tr>
          <th scope="col">Service</th>
          <th scope="col">Why it is contacted and what it receives</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">OpenAI (<code>api.openai.com</code>)</th>
          <td>To identify a venue, the server sends the active extraction instructions, city name, allowed coordinate range, post title and up to 2,000 characters of post or comment body. The instructions can include a moderator’s custom prompt. OpenAI returns a match decision and, for a match, the proposed place name and coordinates. The server authenticates with an API key held in the platform’s secret app settings.</td>
        </tr>
        <tr>
          <th scope="row">Photon (<code>photon.komoot.io</code>)</th>
          <td>To resolve a city that has no preset or cached result, the server sends the moderator-entered city search text, which may include a state or country, with fixed search options. Photon returns a place name and geographic data.</td>
        </tr>
        <tr>
          <th scope="row">OpenStreetMap (<code>tile.openstreetmap.org</code>)</th>
          <td>To draw an uncached map area, the server requests an image by zoom level and tile coordinates. Those coordinates identify the area of the map being viewed. The viewer’s browser requests the tile from the app.</td>
        </tr>
      </tbody>
    </table>
    <p>The Photon and tile requests identify Maps of Places in the server’s User-Agent header. Neither request includes discussion text or a viewer account identifier as a separate field.</p>
    <h2>What the app keeps</h2>
    <p>Moderators’ configuration, including city selections and custom instructions, is stored in platform settings. The app uses the platform’s Redis storage for the following records.</p>
    <table>
      <thead>
        <tr>
          <th scope="col">Record</th>
          <th scope="col">Contents and retention</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Map pins</th>
          <td>Up to 250 per community, keeping the most recent by source creation time. Each pin includes the source ID, link and title, score, comment count, creation time, city, place label and coordinates. Scans can replace the set. Pins have no time-based expiry.</td>
        </tr>
        <tr>
          <th scope="row">Extraction diagnostics</th>
          <td>Up to 500 recent attempts per community, including misses and failures. Each can contain a timestamp, city, source ID, content type, link, up to 200 characters of title and 400 characters of body, outcome, model output and error details. Older entries roll off as new ones arrive. There is no time-based expiry. The expanded map client fetches these entries even when its debug panel is hidden, so people with access to the map can receive the excerpts. The client can also request the active extraction instructions.</td>
        </tr>
        <tr>
          <th scope="row">City searches</th>
          <td>A normalized copy of the query is the cache key. Successful matches store the city label, center, bounds and zoom settings without a set expiry. A search that returns no match is cached for five minutes.</td>
        </tr>
        <tr>
          <th scope="row">Map tiles</th>
          <td>Image data is cached by zoom level and tile coordinates with a seven-day expiry.</td>
        </tr>
      </tbody>
    </table>
    <p>The hosting platform also handles operational logs. Depending on the operation, these can include community and city names, scan counts, title excerpts, matched places, snippets of model output and provider errors. The Redis limits above apply to app storage. Hosting logs and external providers have their own retention practices.</p>
    <h2>Corrections and removal</h2>
    <p>When the app receives a deletion event for a post in its installed community, it removes the pin matching that post ID. This does not automatically clear diagnostic excerpts, comment pins or copies imported into another community. Moderators have separate actions to clear all pins and to clear the extraction log for their installation. Clearing app data does not delete the original discussion.</p>
    <p>For a privacy question or removal request, privately message the developer, <strong>u/Jonaaldas</strong>, or contact the moderators of the community displaying the map. Include the community name and source link. You do not need to repeat sensitive text in your request.</p>
  </PolicyDocument>
</template>
