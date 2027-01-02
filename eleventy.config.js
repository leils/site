const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");
const embedEverything = require("eleventy-plugin-embed-everything");
const process = require('node:process');
const markdownIt = require("markdown-it");




module.exports = async function (eleventyConfig) {
  const md = markdownIt({ html: true });
    const { EleventyRenderPlugin } = await import("@11ty/eleventy");
    eleventyConfig.addPlugin(EleventyRenderPlugin);

    const { EleventyHtmlBasePlugin } = await import("@11ty/eleventy");
    eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

    eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
        formats: ["webp", "gif", "auto"],
        sharpOptions: {
        animated: true,
        },
    });


    eleventyConfig.addPlugin(embedEverything);
    eleventyConfig.addPassthroughCopy("CNAME");

    eleventyConfig.addCollection("indexProject", function (collectionsApi) {
        const experiments = collectionsApi.getFilteredByTag("experiment");
        const projects = collectionsApi.getFilteredByTag("project");

        // Deduplicate and sort by date
        return [...new Set([...experiments, ...projects])].sort((a, b) => a.date - b.date);
    });

  eleventyConfig.addPairedShortcode("details", function(content, summaryText) {
    const renderedSummary = md.renderInline(summaryText);
    const renderedBody = md.render(content);
    
    return `<details>
        <summary>${renderedSummary}</summary>
        <div class="details-content">
            ${renderedBody}
        </div>
        </details>`;
    });


// export default function (eleventyConfig) {
//   eleventyConfig.addCollection("eitherTag", function (collectionsApi) {
//     const tagOne = collectionsApi.getFilteredByTag("tagOne");
//     const tagTwo = collectionsApi.getFilteredByTag("tagTwo");
    
//     // Deduplicate and sort by date
//     return [...new Set([...tagOne, ...tagTwo])].sort((a, b) => a.date - b.date);
//   });
// }

    // eleventyConfig.addFilter("justYear", (dateString) => {
    //     dateObj = new Date(dateString);
    //     return DateTime.fromJSDate(dateObj, { zone: 'utc' }).toFormat('yyyy');
    // });

    // eleventyConfig.addCollection("techTags", function(collectionApi) {
    //     let techMap = new Map();

    //     collectionApi.getAll().forEach(item => {
    //       if ("tech" in item.data) {
    //         item.data.tech.forEach(tag => {
    //           if (!techMap.has(tag)) {
    //             techMap.set(tag, []);
    //           }
    //           techMap.get(tag).push(item);
    //         });
    //       }
    //     });

    //     return techMap;
    //   });
    // eleventyConfig.addCollection("techTags", function(collectionApi) {
    //     const techMap = {};

    //     collectionApi.getAll().forEach(item => {
    //       const techList = item.data.tech;
    //       if (Array.isArray(techList)) {
    //         techList.forEach(tag => {
    //           if (!techMap[tag]) {
    //             techMap[tag] = [];
    //           }
    //           techMap[tag].push(item);
    //         });
    //       }
    //     });

    //     // console.log(Object.keys(techMap));
    //     // console.log('HELLLO!!!!!!!!!')
    //     // console.log(techMap);
    //     return techMap; // Must return a plain object!
    //   });
};