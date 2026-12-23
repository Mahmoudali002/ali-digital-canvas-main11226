import type { ArticleRecord } from "../types";

export const enArticles: ArticleRecord[] = [
  {
    slug: "does-your-business-need-automation",
    title: "How do you know your business actually needs automation, and how do you work out what it will save?",
    seoTitle:
      "AI automation for small business: how to tell if you need it and how to work out the saving — Mahmoud Ali",
    description:
      "A practical guide for small and medium business owners: five signs your business needs automation, a ten-minute way to work out the saving yourself, and where to start.",
    excerpt:
      "Before you pay anyone selling digital transformation, learn how to pick the processes worth automating and work out the saving with your own numbers.",
    status: "published",
    publishedAt: "2026-12-23",
    readingMinutes: 7,
    tags: ["automation", "AI for business", "small and medium business"],
    audience: "Owners and managers of small and medium businesses",
    takeaways: [
      "Automate what repeats, leave what gets decided.",
      "Work out the time and the errors before you pay, not after.",
      "Start with one process and measure it before you expand."
    ],
    sections: [
      {
        id: "before-you-pay",
        heading: "Before you pay, ask two questions",
        paragraphs: [
          "Most of what lands in front of a small business owner under the name automation starts with tools: a subscription here, a bot there, and a dashboard nobody has time to learn. Tools are not the problem. The problem is that repetitive work is eating the company's time and nobody has sat down to count it.",
          "Before you pay anyone, answer two questions: which processes in your business take more time than they are worth? And if you automated them, how many hours a month would you get back? Those answers come from your numbers, not from a video on YouTube."
        ]
      },
      {
        id: "signals",
        heading: "Five signs your business needs automation",
        paragraphs: [
          "These signs are not theory. If you recognise two or three of them in your own business, you have work worth looking at."
        ],
        steps: [
          {
            title: "The same work repeats every day in the same steps",
            body: "If someone opens the same file, writes the same reply, or moves the same data from one place to another every day, that is the first candidate. Repetitive work is where automation succeeds more than anywhere else."
          },
          {
            title: "Orders stop when one person is away",
            body: "If work stops when a manager or a specific employee takes a holiday, the problem is not the person. The problem is that the whole step lives in their head. Automation turns that step into something written down and fixed, so anyone can run it."
          },
          {
            title: "The same mistake keeps coming back",
            body: "If you find the same error every month, a missing order, a wrong price, or a customer waiting for a reply nobody sent, that is manual work draining the team. A system does not get tired and does not forget."
          },
          {
            title: "Customers wait longer than they should for a reply",
            body: "If the first reply to a new customer takes hours, that is money leaking. Most people ask the same five questions, and those replies can be prepared automatically, with a human reviewing the cases that need judgement."
          },
          {
            title: "You are slower than the market where speed matters",
            body: "If a competitor ships a campaign or a product in a day and you take a week, that gap is a real cost you pay every month."
          }
        ]
      },
      {
        id: "what-not-to-automate",
        heading: "What not to automate, whatever anyone tells you",
        paragraphs: [
          "Automation is not a cure for everything. In some cases it makes things worse, because you are speeding up a process that was already wrong."
        ],
        bullets: [
          "A broken process: if the manual step carries a wrong decision, automation repeats it faster. Fix the step first, then automate it.",
          "Work that needs human judgement: special pricing, a sensitive complaint, negotiation. Leave those to people, and let the system prepare the information for them.",
          "Low volume: if the process runs twice a month, building automation costs more than it saves."
        ],
        callout: {
          title: "A rule that holds in most cases",
          body: "Automate what repeats, leave what gets decided."
        }
      },
      {
        id: "calculate",
        heading: "How to work out the saving yourself in ten minutes",
        paragraphs: [
          "You do not need anyone else's numbers or a feasibility study. You need paper, a pen, and one employee who will answer a few questions honestly."
        ],
        steps: [
          {
            title: "Pick one process",
            body: "Not all of them at once. Pick the one that hurts most, the one that holds up the work after it when it is late."
          },
          {
            title: "Measure the real time",
            body: "How many minutes the process takes each time, and how many times a week it runs. Multiply them, and you have the total hours per month."
          },
          {
            title: "Turn the time into money",
            body: "Take the hourly cost of the person doing the process, salary and costs included. Lost hours times hourly cost is what you are paying for work that could run on its own."
          },
          {
            title: "Add the cost of errors",
            body: "How many errors a month, and what does each one cost you? Rework, an unhappy customer, a returned order. Repeated errors cost more than most people think."
          },
          {
            title: "Subtract the cost of the solution",
            body: "The monthly subscription, the setup time, and the human review time. The difference between the two numbers is the real saving."
          },
          {
            title: "Work out the break-even",
            body: "Divide the setup cost by the monthly saving and you know after how many months the solution pays for itself. If that number is far away, this process is not the priority right now."
          }
        ],
        callout: {
          title: "A worked example",
          body: "An employee prepares orders by hand for 40 minutes a day, 20 days a month, which is 13 hours and 20 minutes a month on one process alone. If the solution turns that into 10 minutes of review a day, they get back 10 hours a month. Multiply that by your hourly cost and compare it with the cost of the solution. The figures here are only an illustration, so replace them with your own."
        }
      },
      {
        id: "where-to-start",
        heading: "Where to start: three processes that work in most small businesses",
        paragraphs: [
          "If you cannot choose, these are the three processes that produce a result fastest in small and medium businesses."
        ],
        steps: [
          {
            title: "Repeated replies",
            body: "Questions about prices, appointments and availability. Prepare clear answers, and a system that replies on your behalf when nobody is there, with a person reviewing the cases that need an opinion."
          },
          {
            title: "Order and data preparation",
            body: "Moving order details from WhatsApp or Facebook into a file or a system. This is the first place where time disappears and mistakes appear."
          },
          {
            title: "Repeated content production",
            body: "Product images, product descriptions and weekly posts. This is where AI genuinely helps, on the condition that a person reviews before publishing, because anything that goes out under the brand has to be owned by someone."
          }
        ]
      },
      {
        id: "from-my-work",
        heading: "From my own work: the Photoshop job that used to take days",
        paragraphs: [
          "At Dream Studio, an advertising agency, production ran on handwork: design after design, with every campaign needing a large amount of repetitive work. I connected Photoshop's tools to a software assistant that works through commands, and the team began running the design steps through commands instead of repeating them by hand. What used to take days now finishes in hours.",
          "What that work taught me: the tool on its own is not enough. The team has to be trained on the new way, or it goes back to the old way within a week.",
          "The same story at Mobile Magic: product images and daily posts were taking a large share of the time, so I built a path that produces the images and the first drafts of the copy quickly, with the final decision staying with someone on the team."
        ]
      },
      {
        id: "before-you-sign",
        heading: "Before you pay: five questions for anyone who will do the work",
        paragraphs: [
          "These questions protect you from a project that fails two months later. If someone is annoyed by them, that is an answer in itself."
        ],
        checklist: [
          "Write the process you will automate, step by step. If they cannot write it, they cannot build it.",
          "Who reviews the output, and what happens when the system gets it wrong?",
          "Where does our data go, and who can see it?",
          "If we stop working together, what keeps running on our side?",
          "What is the first result we will see, and after how many weeks?"
        ]
      },
      {
        id: "first-two-weeks",
        heading: "The first two weeks: a simple plan",
        paragraphs: [
          "You do not need a ten-page digital transformation plan. You need two disciplined weeks."
        ],
        steps: [
          {
            title: "Week one: count",
            body: "Log every process that repeats and the time it takes. Buy nothing this week."
          },
          {
            title: "Choose one process only",
            body: "The one with the biggest time and the clearest impact. One, not five."
          },
          {
            title: "Week two: try small and measure",
            body: "Run the solution on a limited scope, and compare time and errors before and after in the same way."
          },
          {
            title: "Then decide",
            body: "If the result is clear, expand. If it is not, change the process or the approach, not just the tool."
          }
        ]
      }
    ],
    faq: [
      {
        question: "I run a small business. Isn't automation too big for me?",
        answer: "The opposite. Small businesses benefit most, because every hour saved shows up in the result straight away. What you do not need is a big system. You need one process to start with."
      },
      {
        question: "Do I have to buy expensive subscriptions?",
        answer: "No. In many cases the tool you already have, Excel or Google Sheets or WhatsApp Business, is enough if the process is set up properly. Expensive tools go in when the process itself justifies them, not before."
      },
      {
        question: "Will AI replace my employees?",
        answer: "Not in the work we are talking about here. It takes away the repetition, and the employee focuses on the decision and the customer. What I have seen in my own work is that the team that was trained is the one that made it work, not the team that was pushed aside."
      },
      {
        question: "How do I know the implementation worked?",
        answer: "By comparing time and errors before and after on the same process. If you cannot measure it, you cannot judge it, and you will be paying based on a feeling."
      }
    ],
    cta: {
      title: "Want to know which process to start with?",
      body: "Send me three repetitive processes in your business and I will tell you which one is worth doing first, and how to work out the numbers for it.",
      label: "Get in touch",
      subject: "Question about automating a process in my business"
    },
    relatedCaseStudySlug: "photoshop-mcp-automation",
    relatedSlugs: ["ai-product-photos-small-shop", "chatgpt-gemini-claude-office-work"]
  },
  {
    slug: "ai-product-photos-small-shop",
    title: "AI product photos: how a small shop gets professional images without a studio",
    seoTitle: "AI product photos for small shops: a practical guide — Mahmoud Ali",
    description:
      "A practical guide for shop owners: how to produce professional product images with a phone and AI, what not to do with them, and how to keep the brand looking consistent.",
    excerpt:
      "You do not need a studio or a photographer for every product. You need a clean shot, a repeatable process, and rules that protect the brand.",
    status: "published",
    publishedAt: "2026-12-23",
    readingMinutes: 6,
    tags: ["product photos", "AI for online shops", "e-commerce"],
    audience: "Owners of online shops and pages selling online",
    takeaways: [
      "The original photo is the foundation; AI improves what is around it.",
      "Any change to the product itself means returns and bad reviews.",
      "Consistency in angle and lighting is what makes a shop look professional."
    ],
    sections: [
      {
        id: "why",
        heading: "The photo sells before the price does",
        paragraphs: [
          "In an online shop the customer cannot touch the product. The photo does that job, and if it is weak, the best price in the market will not save it.",
          "The problem is that professional photography for every product is expensive and slow, so most small shops shoot on a phone on a table. The result looks like exactly that: a busy background, uneven light, and colours that are not true."
        ]
      },
      {
        id: "what-ai-does",
        heading: "What AI does, and what it does not",
        paragraphs: [
          "Let us be clear from the start: the tool will not invent a product you do not have. What it does is take the real photo of the product, place it on a clean background or in a scene, fix the light and the shadow, and produce different versions for a campaign."
        ],
        steps: [
          {
            title: "What it does well",
            body: "Studio backgrounds, lifestyle scenes, upscaling, and a consistent look across a catalogue."
          },
          {
            title: "What it does at a risk",
            body: "Changing the details of the product itself. If the tool changed a colour, a material or a size, the photo is wrong even when it looks beautiful."
          },
          {
            title: "What it does not do",
            body: "Photograph a product that does not exist, or hide a real defect. That is not smart work, that is work that wins money once and loses a customer for good."
          }
        ]
      },
      {
        id: "workflow",
        heading: "The process that works: four steps",
        paragraphs: ["The order matters. Skip a step and the result looks good while being inaccurate."],
        steps: [
          {
            title: "Shoot it properly first",
            body: "Plain background, light from one side, the phone steady, and a clean product. A bad original stays bad after any tool."
          },
          {
            title: "Cut the product out of the background",
            body: "Background removal tools are accurate now, and this is the step that makes the image usable anywhere."
          },
          {
            title: "Put the product in a scene",
            body: "A studio background for the main product shot, a lifestyle scene for posts and ads. Stay consistent for each section of the shop."
          },
          {
            title: "Review before publishing",
            body: "Compare the image with the real product: colour, material, details, size. If anything differs, do not use it."
          }
        ]
      },
      {
        id: "brand-rules",
        heading: "Rules that make a shop look like a brand",
        bullets: [
          "One angle for every product in the same section.",
          "The same kind of lighting and background, so the catalogue reads as one piece.",
          "True colours matter more than pretty colours.",
          "Leave empty space for text, because you will need the product name and price on the image.",
          "Prepare a square version for the catalogue and a tall one for stories and reels."
        ]
      },
      {
        id: "risk",
        heading: "The mistake that costs you returns",
        paragraphs: [
          "In the shop work I have done, the images that moved orders were the ones that showed the product clearly: its details, its size in a hand, and its real colours. Beautiful artistic images help an ad, but a catalogue needs clarity."
        ],
        callout: {
          title: "One rule that protects your reputation",
          body: "If the image makes the product look better than it is, the customer will open the box and find something else. A return costs you shipping and packaging, and a bad review costs you the customers who would have come. The image has to be better than a plain phone shot, and faithful to the product at the same time."
        }
      },
      {
        id: "my-work",
        heading: "From my own work",
        paragraphs: [
          "At Mobile Magic, product images and daily posts were taking a large share of the time. I built a path that produces the images and the first drafts of the copy quickly, with the final decision staying with someone on the team: does this image match the product in the stockroom or not.",
          "On a hair-care products page I worked on, the images were the hardest part, because the product itself is simple and all the difference is in how you present it. What worked was fixing one look for the whole page, instead of every post having its own style."
        ]
      },
      {
        id: "checklist",
        heading: "Before you publish: a checklist",
        checklist: [
          "Does the image match the product in colour, material and shape?",
          "Does the background compete with the product?",
          "Is it in the same style as the rest of the products in that section?",
          "Is there space for the name and the price?",
          "Do you have a square and a tall version?",
          "Could the image mislead anyone about the size?"
        ]
      },
      {
        id: "start-small",
        heading: "Start with the smallest thing",
        paragraphs: ["Do not rebuild the whole catalogue in one day. Try a small set and compare for yourself."],
        steps: [
          {
            title: "Pick five products",
            body: "The ones that sell most, or the ones whose photos are weakest today."
          },
          {
            title: "Shoot them the same way",
            body: "Same place and same light, so you are seeing the effect of the tool, not of the photography."
          },
          {
            title: "Run the whole path",
            body: "From the original photo all the way to publishing on the shop and the page."
          },
          {
            title: "Compare",
            body: "Same products, old images and new ones, and look at the difference in engagement and orders."
          }
        ]
      }
    ],
    faq: [
      {
        question: "Do I need to buy a subscription?",
        answer: "Not at the start. Free background removal tools and your phone camera can give a good result. A subscription makes sense when you need volume or a consistent look."
      },
      {
        question: "Will AI replace the photographer?",
        answer: "For small, repeatable products, yes, it reduces how much you depend on one. For products that need a specific feel or an exact size reference, a photographer is still better."
      },
      {
        question: "Are generated images allowed in ads?",
        answer: "Check the platform's policy before you advertise, especially if the image contains results or claims. More important is that the image matches the product that arrives, because that is what protects you from returns and complaints."
      }
    ],
    cta: {
      title: "Want to know which products to start with?",
      body: "Send me your shop link and I will tell you which five products to start with, and what is holding your images back right now.",
      label: "Get in touch",
      subject: "Question about AI product photos"
    },
    relatedCaseStudySlug: "mobile-magic-ecommerce"
  },
  {
    slug: "chatgpt-gemini-claude-office-work",
    title: "ChatGPT, Gemini or Claude? Choosing the right tool for office work in Egypt",
    seoTitle: "ChatGPT vs Gemini vs Claude: a practical comparison for office work — Mahmoud Ali",
    description:
      "A practical comparison, not a theoretical one: which tool to choose for your email, reports, files and spreadsheets, and how to test it yourself in half an hour before paying for a subscription.",
    excerpt:
      "The question is not which one is strongest. It is which one fits the task in front of you. A decision guide for each office task.",
    status: "published",
    publishedAt: "2026-12-23",
    readingMinutes: 7,
    tags: ["AI tools", "office work", "choosing tools"],
    audience: "Employees and managers in small and medium businesses",
    takeaways: [
      "Choose the tool by the task, not by what people say.",
      "The tool already inside your account, Google or Microsoft, saves more time than the strongest tool.",
      "Test on your real work before you pay for a subscription."
    ],
    sections: [
      {
        id: "wrong-question",
        heading: "The wrong question",
        paragraphs: [
          "Every month a new release arrives, and with it a set of comparisons telling you which one is strongest. The problem is that strongest in a test is not necessarily best for your work.",
          "In office work, three things actually make the difference: whether the tool reaches your files and email, whether it understands the Arabic you write, and whether it saves time on the task that repeats every day."
        ]
      },
      {
        id: "real-differences",
        heading: "The real difference in day-to-day work",
        paragraphs: ["Setting benchmark scores aside, these are the things that matter to someone working eight hours."],
        steps: [
          {
            title: "Integration with email and files",
            body: "If your company runs on Google (Gmail, Docs, Drive), the tool inside that same account saves you the copying and pasting. If your company runs on Microsoft, the account flips the choice."
          },
          {
            title: "Long files",
            body: "Contracts, minutes, reports. Not every tool reads a long file with the same accuracy, and that matters in administrative and legal work."
          },
          {
            title: "Writing in Arabic",
            body: "The difference between one tool and another in Egyptian Arabic is obvious, especially in formal email and customer replies. Test it yourself on a text from your own work."
          },
          {
            title: "Images and presentations",
            body: "If your work involves product images or presentations, the tool that generates images and edits existing files wins."
          },
          {
            title: "Automation and code",
            body: "If you are turning repetitive work into a tool or a script, you need the one that writes code and works on project files."
          }
        ]
      },
      {
        id: "by-task",
        heading: "A decision for each task",
        paragraphs: ["Instead of hunting for one tool for everything, start from the task. That is what actually saves time."],
        steps: [
          {
            title: "Email and reports",
            body: "The tool inside your email, so it reads the context and replies without copying and pasting."
          },
          {
            title: "Summarising a contract or minutes",
            body: "The one that handles long files safely, and review the output yourself before relying on it."
          },
          {
            title: "Spreadsheets and numbers",
            body: "The one that works through the sheet step by step and explains the formula, not the one that returns a final number with no method."
          },
          {
            title: "Product images and presentations",
            body: "The one with image generation and file editing, or a specialist image tool if that is most of your work."
          },
          {
            title: "Turning repetitive work into a tool",
            body: "The one that writes code and works on a project, with room to test before you ship."
          }
        ]
      },
      {
        id: "dont-choose-by-benchmark",
        heading: "Do not choose from a benchmark",
        callout: {
          title: "Tools change every few months",
          body: "The one that leads this month can be second next month. The decision that lasts is the one built on your work: the task, the files, and the language. Benchmarks are a signal, not a decision."
        }
      },
      {
        id: "test-in-30-min",
        heading: "How to test it yourself in half an hour",
        paragraphs: ["This method replaces every comparison you will read, because it measures what you actually need."],
        steps: [
          {
            title: "Pick five tasks from your work",
            body: "A hard email, summarising minutes, a spreadsheet, a piece of marketing copy, and a question about a file you already have."
          },
          {
            title: "Write one prompt",
            body: "The same prompt on all three tools, so the comparison is fair."
          },
          {
            title: "Measure three things",
            body: "Accuracy, quality of the Arabic, and the review time you need after the output."
          },
          {
            title: "Work out the real time",
            body: "The time saved minus the time you spent reviewing and correcting. That number is the real gain."
          },
          {
            title: "Decide",
            body: "The tool that won on most of your tasks is the one to pay for, not the one that won in a video."
          }
        ]
      },
      {
        id: "my-work",
        heading: "From my own work",
        paragraphs: [
          "People doing serious work usually use more than one tool, and each has its place: one for writing and analysis, one for images and the files inside a Google account, and one for long files and code.",
          "What I have learned is that the difference is not in the tool, it is in the prompt and in knowing what to ask. The same tool gives a weak result from a weak question.",
          "In companies, the biggest risk is not which tool you choose, it is every employee working with a different tool in a different way. Standardising saves more than upgrading."
        ]
      },
      {
        id: "company-decision",
        heading: "A company decision, not an individual one",
        bullets: [
          "How many seats do you actually need? Do not pay for more than will use it.",
          "Will customer data go into the tool? If so, you need a written policy.",
          "Who reviews the output before it reaches a customer?",
          "Training: a tool without training becomes a paid subscription nobody uses."
        ]
      },
      {
        id: "checklist",
        heading: "Before you pay for the subscription",
        checklist: [
          "Have you tested it on five real tasks?",
          "Did you compare review time, not just response time?",
          "Do you know who reviews the output?",
          "Do you know where your data is stored?",
          "Do you have a way to standardise it across the team?"
        ]
      }
    ],
    faq: [
      {
        question: "Can I use more than one tool?",
        answer: "Yes, and that is what most people doing serious work do. The point is to know why you use each one, or you end up paying twice for the same job."
      },
      {
        question: "Is the free tier enough?",
        answer: "For simple tasks, yes. If you use it every day for real work, the limits will stop you mid-task, and the subscription becomes cheaper than your time."
      },
      {
        question: "Which one is best in Arabic?",
        answer: "There is no fixed answer, and the gap changes with every release. Test on a text from your own work; that is the only test that matters."
      },
      {
        question: "Is the data safe?",
        answer: "That is a policy question, not a tool question. Ask where the data is stored, who can see it, and whether it is used for training. And check your own company's policy before you put customer data anywhere."
      }
    ],
    cta: {
      title: "Need a decision on tools for your company?",
      body: "Send me the five tasks that take the most time in your week and I will tell you which tool to test first and how to measure it.",
      label: "Get in touch",
      subject: "Question about choosing an AI tool for work"
    },
    relatedSlugs: ["does-your-business-need-automation", "ai-product-photos-small-shop"]
  },
  {
    slug: "team-ai-training-before-you-pay",
    title: "Training your team on AI: five things to know before you pay",
    seoTitle: "Training your team on AI: five things to know before you pay — Mahmoud Ali",
    description:
      "Not a video course. A practical guide to who should start, how to tell the team actually learned, and what makes training collapse a month later.",
    excerpt:
      "Training is not videos people watch. Training is the work on Monday being done a different way.",
    status: "published",
    publishedAt: "2026-12-23",
    readingMinutes: 6,
    tags: ["team training", "adopting AI", "small and medium business"],
    audience: "Owners and managers about to train their team",
    takeaways: [
      "Start with one person who owns the process, not the whole team.",
      "Measure the work done after the training, not attendance.",
      "Training without a written reference dies within a month."
    ],
    sections: [
      {
        id: "course-vs-training",
        heading: "A course is not training",
        paragraphs: [
          "The easiest thing to do when you decide to train the team is buy a course and drop it in the group chat. The team watches it, says it looks good, and Monday's work looks exactly the same.",
          "The difference is not in the content, it is in the practice. A course shows what is possible. Training makes someone do something they are responsible for, with someone correcting them."
        ]
      },
      {
        id: "who-starts",
        heading: "Start with one person, not the team",
        paragraphs: [
          "The whole team at once is chaos: some learn fast, some get lost, and nobody has time to follow up with anyone.",
          "Start with the person who owns the process you want to change, not the person most excited about technology. The enthusiast will fire you up for a month and forget. The person doing the work is the one who will find the benefit in their own day."
        ],
        steps: [
          {
            title: "Pick the process that hurts",
            body: "One only, the one with the biggest time cost and the clearest effect on the work after it."
          },
          {
            title: "Pick the person who does it",
            body: "Not the person who manages it. The one with their hands in the work."
          },
          {
            title: "Let them try first",
            body: "Let them get it wrong and fix it, and ask one question: how much time did that save?"
          }
        ]
      },
      {
        id: "order",
        heading: "The order: a task before a tool",
        paragraphs: [
          "Start by explaining tools and the team learns buttons and forgets them. Start with a task that has a deadline and they learn a method."
        ],
        steps: [
          {
            title: "A real task with a deadline",
            body: "Actual work that is due, not practice on made-up data."
          },
          {
            title: "One written prompt",
            body: "The whole team uses the same wording at first, so the results can be compared."
          },
          {
            title: "A short review after each task",
            body: "Ten minutes: what worked, what needed correcting, and what changes next time."
          }
        ]
      },
      {
        id: "measure",
        heading: "How to tell they actually learned",
        paragraphs: [
          "Attendance is not a measure, and neither is the number of videos watched. The measure is the work being done without you."
        ],
        bullets: [
          "They do the task without being asked.",
          "They fix their own mistakes before the work reaches review.",
          "The quality holds when you are not in the room.",
          "They use it on work you did not train them on, which is the strongest sign."
        ],
        callout: {
          title: "A simple before-and-after test",
          body: "Take the same task before and after the training, and record the time and the number of corrections. If the time fell and the corrections fell, the training worked. If the time fell and the corrections rose, you gained speed and lost quality, and that is not a win."
        }
      },
      {
        id: "non-adopters",
        heading: "The people who will not use it",
        paragraphs: [
          "Not everyone moves at the same speed, and there is always one or two who never open the tool. That is normal, and forcing them makes them resist harder.",
          "What works is making the tool the easiest path for the work: the file they receive goes through the new step, instead of it being their choice. People who find that the work passes through there go with it."
        ],
        bullets: [
          "Do not ask anyone to use a tool; ask for the work itself, at the quality and time you need.",
          "Let the output of the people on the new method show up in review, and let the result speak."
        ]
      },
      {
        id: "month-after",
        heading: "What makes training collapse a month later",
        paragraphs: [
          "Most training does not fail on the day. It fails a month later. These are the usual reasons."
        ],
        steps: [
          {
            title: "No time set aside",
            body: "The team went back to the old way because no time was booked for trying. If it is not in the schedule, it will not happen."
          },
          {
            title: "No written reference",
            body: "Everyone remembers something different. Without one page with the steps and the prompts, the method falls apart in two weeks."
          },
          {
            title: "The manager does not use it",
            body: "The moment the team sees the manager back on the old method, they go back with him."
          },
          {
            title: "The tool changed and nobody updated the team",
            body: "Tools update every few months, the team gets confused, and each person assumes they are the one doing it wrong."
          },
          {
            title: "The measure was attendance",
            body: "If the measure is that the course was completed, there is no measure at all."
          }
        ]
      },
      {
        id: "my-work",
        heading: "From my own work: Dream Studio",
        paragraphs: [
          "At Dream Studio, automation was half the job. The other half was the whole team learning to work the new way. If the tool had been installed and the team left alone, they would have gone back to the old method within a week.",
          "What worked there: the same commands for the whole team, one reference page, and one person they could ask. Most important, the person running the work was on the new method with them.",
          "The lesson I took out of it: training starts from the task they receive every day, not from explaining tools."
        ]
      },
      {
        id: "three-weeks",
        heading: "A three-week plan",
        paragraphs: ["You do not need an annual training programme. You need three disciplined weeks."],
        steps: [
          {
            title: "Week one: one person, one task",
            body: "Measured before and after the same way."
          },
          {
            title: "Week two: two more people",
            body: "Same task, same reference, and the first person is the one helping them. That also proves what they learned."
          },
          {
            title: "Week three: write the reference",
            body: "The steps, the prompts and the common mistakes on one page the whole team can see."
          }
        ]
      },
      {
        id: "checklist",
        heading: "Before you pay for training",
        checklist: [
          "Do you know which process will change?",
          "Have you decided who starts?",
          "Do you have a real task with a deadline to practise on?",
          "Do you have a way to measure before and after?",
          "Is there time booked in the week to try?",
          "Who writes the reference and keeps it current?"
        ]
      }
    ],
    faq: [
      {
        question: "The team is not excited about AI. What do I do?",
        answer: "Start with the one who is, and let them show the result to the rest. A gain you can see in working hours is stronger than any talk about tools."
      },
      {
        question: "Should the training be online or in person?",
        answer: "The format matters less than the substance: someone working on real work, and someone correcting them. If that happens online, online is enough."
      },
      {
        question: "How much time does it take?",
        answer: "Less than people think, and more than people give it. What matters is that the time is booked and repeated, not one day that ends."
      },
      {
        question: "What if the team is large?",
        answer: "Start with a small group that owns one process, and let them train the rest. Training from a colleague who is doing the work lands better than a lecture."
      }
    ],
    cta: {
      title: "Need a training plan for your team?",
      body: "Send me the name of the process you want to change and how many people work on it, and I will tell you who should start and how to measure it in two weeks.",
      label: "Get in touch",
      subject: "Question about training the team on AI"
    },
    relatedCaseStudySlug: "photoshop-mcp-automation",
    relatedSlugs: ["does-your-business-need-automation", "chatgpt-gemini-claude-office-work"]
  }
];
