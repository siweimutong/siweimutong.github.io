// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Selected research projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-collaborators",
          title: "Collaborators",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cooperators/";
          },
        },{id: "nav-students",
          title: "Students",
          description: "From the Institute of Architecture, Beijing University of Technology",
          section: "Navigation",
          handler: () => {
            window.location.href = "/students/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "post-a-post-with-image-galleries",
      
        title: "a post with image galleries",
      
      description: "this is what included image galleries could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/photo-gallery/";
        
      },
    },{id: "post-a-post-with-tabs",
      
        title: "a post with tabs",
      
      description: "this is what included tabs in a post could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/tabs/";
        
      },
    },{id: "post-a-post-with-typograms",
      
        title: "a post with typograms",
      
      description: "this is what included typograms code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/typograms/";
        
      },
    },{id: "post-a-post-that-can-be-cited",
      
        title: "a post that can be cited",
      
      description: "this is what a post that can be cited looks like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/post-citation/";
        
      },
    },{id: "post-a-post-with-pseudo-code",
      
        title: "a post with pseudo code",
      
      description: "this is what included pseudo code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/pseudocode/";
        
      },
    },{id: "post-a-post-with-code-diff",
      
        title: "a post with code diff",
      
      description: "this is how you can display code diffs",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/code-diff/";
        
      },
    },{id: "post-a-post-with-advanced-image-components",
      
        title: "a post with advanced image components",
      
      description: "this is what advanced image components could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/advanced-images/";
        
      },
    },{id: "post-a-post-with-vega-lite",
      
        title: "a post with vega lite",
      
      description: "this is what included vega lite code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/vega-lite/";
        
      },
    },{id: "post-a-post-with-geojson",
      
        title: "a post with geojson",
      
      description: "this is what included geojson code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/geojson-map/";
        
      },
    },{id: "post-a-post-with-echarts",
      
        title: "a post with echarts",
      
      description: "this is what included echarts code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/echarts/";
        
      },
    },{id: "post-a-post-with-chart-js",
      
        title: "a post with chart.js",
      
      description: "this is what included chart.js code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/chartjs/";
        
      },
    },{id: "post-a-post-with-tikzjax",
      
        title: "a post with TikZJax",
      
      description: "this is what included TikZ code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tikzjax/";
        
      },
    },{id: "post-a-post-with-bibliography",
      
        title: "a post with bibliography",
      
      description: "an example of a blog post with bibliography",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/post-bibliography/";
        
      },
    },{id: "post-a-post-with-jupyter-notebook",
      
        title: "a post with jupyter notebook",
      
      description: "an example of a blog post with jupyter notebook",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/jupyter-notebook/";
        
      },
    },{id: "post-a-post-with-custom-blockquotes",
      
        title: "a post with custom blockquotes",
      
      description: "an example of a blog post with custom blockquotes",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/custom-blockquotes/";
        
      },
    },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
      
        title: "a post with table of contents on a sidebar",
      
      description: "an example of a blog post with table of contents on a sidebar",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/sidebar-table-of-contents/";
        
      },
    },{id: "post-a-post-with-audios",
      
        title: "a post with audios",
      
      description: "this is what included audios could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/audios/";
        
      },
    },{id: "post-a-post-with-videos",
      
        title: "a post with videos",
      
      description: "this is what included videos could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/videos/";
        
      },
    },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
      
        title: "displaying beautiful tables with Bootstrap Tables",
      
      description: "an example of how to use Bootstrap Tables",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tables/";
        
      },
    },{id: "post-a-post-with-table-of-contents",
      
        title: "a post with table of contents",
      
      description: "an example of a blog post with table of contents",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/table-of-contents/";
        
      },
    },{id: "post-a-post-with-giscus-comments",
      
        title: "a post with giscus comments",
      
      description: "an example of a blog post with giscus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/giscus-comments/";
        
      },
    },{id: "post-a-post-with-redirect",
      
        title: "a post with redirect",
      
      description: "you can also redirect to assets like pdf",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/assets/pdf/example_pdf.pdf";
        
      },
    },{id: "post-a-post-with-diagrams",
      
        title: "a post with diagrams",
      
      description: "an example of a blog post with diagrams",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/diagrams/";
        
      },
    },{id: "post-a-distill-style-blog-post",
      
        title: "a distill-style blog post",
      
      description: "an example of a distill-style blog post and main elements",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/distill/";
        
      },
    },{id: "post-a-post-with-twitter",
      
        title: "a post with twitter",
      
      description: "an example of a blog post with twitter",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/twitter/";
        
      },
    },{id: "post-a-post-with-disqus-comments",
      
        title: "a post with disqus comments",
      
      description: "an example of a blog post with disqus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/disqus-comments/";
        
      },
    },{id: "post-a-post-with-math",
      
        title: "a post with math",
      
      description: "an example of a blog post with some math",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/math/";
        
      },
    },{id: "post-a-post-with-code",
      
        title: "a post with code",
      
      description: "an example of a blog post with some code",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/code/";
        
      },
    },{id: "post-a-post-with-images",
      
        title: "a post with images",
      
      description: "this is what included images could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/images/";
        
      },
    },{id: "post-a-post-with-formatting-and-links",
      
        title: "a post with formatting and links",
      
      description: "march &amp; april, looking forward to summer",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/formatting-and-links/";
        
      },
    },{id: "cooperators-qi-ming-明奇",
          title: 'Qi Ming | 明奇',
          description: "Professor (Ph.D. Supervisor),2025-now",
          section: "Cooperators",handler: () => {
              window.location.href = "/cooperators/1_project/";
            },},{id: "news-one-paper-accepted-to-the-26th-design-automation-amp-amp-test-in-europe-conference-amp-amp-exhibition-date-2023-analysis-and-optimization-of-worst-case-time-disparity-in-cause-effect-chains-一篇论文被第-26-届-design-automation-amp-amp-test-in-europe-conference-amp-amp-exhibition-date-2023-接收-analysis-and-optimization-of-worst-case-time-disparity-in-cause-effect-chains",
          title: 'One paper accepted to the 26th Design, Automation &amp;amp;amp; Test in Europe Conference...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-the-44th-ieee-real-time-systems-symposium-rtss-2023-modelling-and-analysis-of-inter-process-communication-delay-in-ros-2-一篇论文被第-44-届-ieee-real-time-systems-symposium-rtss-2023-接收-modelling-and-analysis-of-inter-process-communication-delay-in-ros-2",
          title: 'One paper accepted to the 44th IEEE Real-Time Systems Symposium (RTSS) 2023: “Modelling...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-the-10th-international-symposium-on-dependable-software-engineering-theories-tools-and-applications-setta-2024-timing-analysis-of-cause-effect-chains-for-external-events-with-finite-validity-intervals-一篇论文被第-10-届-international-symposium-on-dependable-software-engineering-theories-tools-and-applications-setta-2024-接收-timing-analysis-of-cause-effect-chains-for-external-events-with-finite-validity-intervals",
          title: 'One paper accepted to the 10th International Symposium on Dependable Software Engineering: Theories,...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-journal-of-systems-architecture-jsa-2025-analysis-and-optimization-of-communication-delay-in-multi-subscriber-environments-of-ros-2-一篇论文被-journal-of-systems-architecture-jsa-2025-接收-analysis-and-optimization-of-communication-delay-in-multi-subscriber-environments-of-ros-2",
          title: 'One paper accepted to Journal of Systems Architecture (JSA) 2025: “Analysis and optimization...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-the-46th-ieee-real-time-systems-symposium-rtss-2025-on-the-scalability-and-efficiency-of-intra-process-communication-in-ros-2-一篇论文被第-46-届-ieee-real-time-systems-symposium-rtss-2025-接收-on-the-scalability-and-efficiency-of-intra-process-communication-in-ros-2",
          title: 'One paper accepted to the 46th IEEE Real-Time Systems Symposium (RTSS) 2025: “On...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-ieee-transactions-on-computer-aided-design-of-integrated-circuits-and-systems-tcad-2025-flexible-zero-copy-ipc-for-processing-chains-in-ros-2-一篇论文被-ieee-transactions-on-computer-aided-design-of-integrated-circuits-and-systems-tcad-2025-接收-flexible-zero-copy-ipc-for-processing-chains-in-ros-2",
          title: 'One paper accepted to IEEE Transactions on Computer-Aided Design of Integrated Circuits and...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-the-47th-ieee-real-time-systems-symposium-rtss-2026-reintegrating-ros-2-into-rtos-a-native-deterministic-real-time-execution-scheme-一篇论文被第-47-届-ieee-real-time-systems-symposium-rtss-2026-接收-reintegrating-ros-2-into-rtos-a-native-deterministic-real-time-execution-scheme",
          title: 'One paper accepted to the 47th IEEE Real-Time Systems Symposium (RTSS) 2026: “Reintegrating...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-to-journal-of-systems-architecture-jsa-timing-analysis-and-optimization-of-cause-effect-chains-for-external-events-with-finite-validity-intervals-一篇论文被-journal-of-systems-architecture-jsa-接收-timing-analysis-and-optimization-of-cause-effect-chains-for-external-events-with-finite-validity-intervals",
          title: 'One paper accepted to Journal of Systems Architecture (JSA): “Timing analysis and optimization...',
          description: "",
          section: "News",},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/siweimutong", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
