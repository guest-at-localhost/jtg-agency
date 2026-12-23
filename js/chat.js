/* JTG assistant: answers common questions from the list below.
   It runs in the visitor's browser. Nothing is sent anywhere and there is no running cost.

   To change an answer, edit "say". To teach it new words, add them to "match":
   the number is how strongly the words point to that topic, and | separates words or phrases. */
(function () {
  'use strict';

  var MAIL = 'hello@jtgagency.com';
  var FORM = ['Go to the enquiry form', '#contact'];
  var PACK = ['See the package', '#package'];

  var TOPICS = [
    { id: 'price', ask: 'What does it cost?',
      match: { 4: 'price|pricing|prices|cost|how much|fee|quote|budget|expensive|afford|cheap|r6500|r6 500', 2: 'rate|charge|pay|investment|money|rand' },
      say: ['Our foundational growth package, The Incrementum, is R6,500 per month.', 'If you have a bigger budget in mind, choose your range in the enquiry form and tell us your goal.'],
      link: PACK, next: ['package', 'start', 'services'] },

    { id: 'package', ask: 'What is in the package?',
      match: { 5: 'client portal|portal', 4: 'incrementum|package|included|include|what do i get|what do you get|deliverable', 3: 'posts|how many|hashtag|caption|stories|plan' },
      say: ['The Incrementum is R6,500 per month and includes:'],
      list: ['8 posts, 6 reels and 2 stories a month', 'Captions, strategy and hashtags', 'Profile optimisation', 'Instagram posting schedule', 'Basic lead generation setup', 'Monthly performance overview meeting', 'Bespoke client portal access'],
      link: PACK, next: ['price', 'process', 'start'] },

    { id: 'services', ask: 'What services do you offer?',
      match: { 4: 'service|what do you do|what do you offer|what does jtg do|what can you do', 2: 'offer|help|marketing|do you do' },
      say: ['We help renovation and construction businesses with:'],
      list: ['Social media management', 'Content creation', 'Lead generation systems', 'Campaign performance optimisation'],
      link: ['See our services', '#services'], next: ['social', 'content', 'leads'] },

    { id: 'social', ask: 'How does social media management work?',
      match: { 5: 'social media|social', 3: 'community|followers|account growth|manage my page|manage my account' },
      say: ['We build a consistent, engaging online presence for you, with strategic content, community management and ongoing account growth.'],
      link: ['See our services', '#services'], next: ['platforms', 'package', 'price'] },

    { id: 'platforms', ask: 'Which platforms do you post on?',
      match: { 5: 'instagram|facebook|tiktok|tik tok|linkedin|youtube|platform|pinterest' },
      say: ['The Incrementum includes an Instagram posting schedule. For any other platform, tell us which one you want in the enquiry form.'],
      link: FORM, next: ['package', 'price'] },

    { id: 'content', ask: 'Do you make the content?',
      match: { 4: 'content|video|reel|film|filming|footage|photo|edit|editing|shoot|template|photography' },
      say: ['Yes. We edit and produce content from your own footage and photos. Every two weeks we send you clear content templates, so you know exactly what to film.'],
      link: ['See our work', '#work'], next: ['package', 'examples'] },

    { id: 'leads', ask: 'Can you get me more leads?',
      match: { 5: 'lead|lead generation|enquiries|inquiries|more customers|more clients|more work|more jobs|new business', 2: 'sales|customers|clients' },
      say: ['That is what our lead generation systems are for. They capture, qualify and follow up on interest automatically, to turn it into enquiries.'],
      link: FORM, next: ['ads', 'results', 'price'] },

    { id: 'ads', ask: 'Do you run paid ads?',
      match: { 6: 'paid ads|google ads|facebook ads', 5: 'ad|ads|advert|advertising|advertise|adverts|advertisement' },
      say: ['Yes, targeted advertising campaigns are part of what we do. Tell us your goal in the enquiry form and we can talk about what fits.'],
      link: FORM, next: ['leads', 'price'] },

    { id: 'branding', ask: 'Do you help with branding?',
      match: { 5: 'branding|brand development|logo|rebrand', 3: 'brand' },
      say: ['Brand development is part of what we do. If you need something specific, such as a logo, mention it in the enquiry form.'],
      link: FORM, next: ['services', 'examples'] },

    { id: 'website', ask: 'Do you build websites?',
      match: { 5: 'website|web design|web site|seo|web page|landing page' },
      say: ['Websites and SEO are not on our list of services. Email ' + MAIL + ' and we can tell you if we can help.'],
      link: ['See our services', '#services'], next: ['services'] },

    { id: 'results', ask: 'How do you track results?',
      match: { 5: 'result|report|reporting|track|roi|guarantee|performance|analytics|measure', 2: 'proof|progress|update|meeting' },
      say: ['You get monthly strategy calls, in-depth performance reports and daily CRM updates, so you can always see how your campaigns are doing.', 'We refine the strategy as we learn what works. We do not promise a fixed number of leads on this website.'],
      next: ['process', 'leads', 'price'] },

    { id: 'process', ask: 'How does it work?',
      match: { 5: 'process|how does it work|how do you work|how it works|approach|what happens next|what happens after|what happens first|next step', 3: 'step|consultation|strategy|onboarding' },
      say: ['There are four steps:'],
      list: ['Consultation: we learn your goals and your market', 'Strategy development: we shape a plan around them', 'Implementation: we roll out your campaigns', 'Monitoring and optimisation: we track, report and refine'],
      link: ['See our approach', '#approach'], next: ['start', 'price'] },

    { id: 'start', ask: 'How do I get started?',
      match: { 5: 'get started|start|sign up|begin|how soon|book|join|available|availability', 2: 'when|soon|interested|hire' },
      say: ['Send us an enquiry. The form asks when you want to start: immediately, in 2 to 4 weeks, or just exploring. The first step is a consultation about your goals.'],
      link: FORM, next: ['process', 'price'] },

    { id: 'who', ask: 'Who do you work with?',
      match: { 5: 'your clients|your customers|who do you work with|who is it for|who do you help|industry|industries|niche|type of business|kind of business', 3: 'renovation|construction|builder|contractor|plumber|electrician|painter|kitchen|bathroom|roofing|tiler|architect|interior|work with' },
      say: ['We specialise in renovation and construction businesses across South Africa. If your business is close to that, tell us about it in the enquiry form.'],
      link: FORM, next: ['services', 'price'] },

    { id: 'where', ask: 'Where are you based?',
      match: { 5: 'where|based|location|located|address|office|area|which city', 3: 'south africa|cape town|johannesburg|durban|pretoria|joburg|gauteng|western cape|near me|country' },
      say: ['JTG Agency is a South African agency, and we work with renovation businesses across the country.'],
      next: ['who', 'contact'] },

    { id: 'about', ask: 'Who is behind JTG?',
      match: { 5: 'jtg stand|stand for|jtg mean|who owns|owner|founder|who are you|who is jtg|who is behind|who is jasmine|about you|about jtg|what is jtg|signature', 2: 'jasmine' },
      say: ['JTG is Jasmine Torah Glenn, and the logo is her signature. JTG Agency is an independent digital marketing studio for the renovation industry.'],
      link: ['Read about us', '#about'], next: ['services', 'examples'] },

    { id: 'examples', ask: 'Can I see your work?',
      match: { 5: 'portfolio|example|case study|case studies|your work|past work|previous work|campaigns|testimonial|review', 2: 'show|see|sample' },
      say: ['You can watch two show day videos and open two mock campaigns, one for brand awareness and one for lead generation. More client work is on the way.'],
      link: ['See our work', '#work'], next: ['services', 'price'] },

    { id: 'contact', ask: 'How do I contact you?',
      match: { 5: 'contact|email|email address|phone|call you|whatsapp|number|reach you|get hold|speak to|talk to|human|person|message you', 2: 'call|chat' },
      say: ['Email ' + MAIL + ' or send the enquiry form, and we will reply to you by email.'],
      link: FORM, next: ['price', 'start'] },

    { id: 'terms',
      match: { 5: 'how do i pay|how to pay|how do we pay|contract|opening hours|office hours|business hours|your hours|weekend|cancel|minimum|notice period|refund|terms|lock in|discount|vat|invoice|debit order|payment method' },
      say: ['This website does not cover that. Email ' + MAIL + ' and we can answer it properly.'],
      link: FORM, next: ['price', 'package'] },

    { id: 'privacy',
      match: { 5: 'privacy|popia|my data|my details|personal information|data safe' },
      say: ['The details you send in the enquiry form are only used to respond to your enquiry. Questions you type here stay in your browser.'],
      next: ['contact'] },

    { id: 'bot',
      match: { 5: 'are you a bot|are you real|robot|are you human|are you ai|chatbot|are you a person|real person' },
      say: ['I am an automatic assistant with answers to common questions. To speak to a person, email ' + MAIL + '.'],
      next: ['services', 'price', 'contact'] },

    { id: 'hello',
      match: { 2: 'hi|hello|hey|howzit|good morning|good afternoon|good evening|morning|hallo|sawubona|molo' },
      say: ['Hello. What would you like to know?'],
      next: ['services', 'price', 'examples'] },

    { id: 'thanks',
      match: { 2: 'thanks|thank you|thank|great|perfect|awesome|cool|ok|okay|bye|goodbye|lekker|dankie' },
      say: ['You are welcome. When you are ready, send us an enquiry.'],
      link: FORM, next: [] }
  ];

  var UNKNOWN = { id: 'unknown',
    say: ['I do not have an answer for that. Try one of these, or email ' + MAIL + '.'],
    link: FORM, next: ['services', 'price', 'process'] };

  /* Finding the best answer */
  function clean(text) {
    return ' ' + text.toLowerCase().replace(/[\u2019']/g, '').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  }
  // True when two words are the same apart from one typing slip.
  function close(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, x = a.length, y = b.length;
    while (i < x && i < y && a[i] === b[i]) i++;
    while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; }
    if (x - i <= 1 && y - i <= 1) return true;
    return x - i === 2 && y - i === 2 && a[i] === b[i + 1] && a[i + 1] === b[i];
  }
  // Everyday words that are one letter away from a topic word, such as "there" and "where".
  var PLAIN = ['there', 'these', 'those', 'three', 'their', 'which', 'while', 'would', 'could', 'should', 'other', 'after', 'right', 'first'];
  // Every topic word. A word that is already one of these is spelled right, so it is never treated as a typo of another.
  var KNOWN = {};
  TOPICS.forEach(function (t) {
    Object.keys(t.match).forEach(function (k) { t.match[k].split('|').forEach(function (w) { KNOWN[w] = KNOWN[w + 's'] = true; }); });
  });
  function typo(w, term) {
    if (term.length < 5 || w.length < 5 || KNOWN[w] || PLAIN.indexOf(w) >= 0) return false;
    return close(w, term) || close(w, term + 's');
  }
  function has(text, words, term) {
    if (term.indexOf(' ') > 0) return text.indexOf(' ' + term + ' ') >= 0 || text.indexOf(' ' + term + 's ') >= 0;
    return words.some(function (w) { return w === term || w === term + 's' || typo(w, term); });
  }
  function find(question) {
    var text = clean(question), words = text.trim().split(' '), best = UNKNOWN, top = 1;
    TOPICS.forEach(function (t) {
      var score = 0;
      Object.keys(t.match).forEach(function (weight) {
        t.match[weight].split('|').forEach(function (term) { if (has(text, words, term)) score += Number(weight) + (term.indexOf(' ') > 0 ? 1 : 0); });
      });
      if (score > top) { top = score; best = t; }
    });
    return best;
  }
  function topic(id) { return TOPICS.filter(function (t) { return t.id === id; })[0]; }

  /* The panel */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var button = $('#ask'), panel = $('#chat'), log = $('.chat__log'), form = $('.chat__form'), input = $('#chat-q');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = matchMedia('(hover: none)').matches;
  var open = false, begun = false, busy = 0;

  function make(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function toEnd(node) { log.scrollTo({ top: node.offsetTop - 16, behavior: still ? 'auto' : 'smooth' }); }

  function reply(t) {
    var box = make('div', 'chat__a');
    t.say.forEach(function (line, i) {
      var p = make('p');
      line.split(MAIL).forEach(function (part, n) {
        if (n) { var m = make('a', '', MAIL); m.href = 'mailto:' + MAIL; p.appendChild(m); }
        p.appendChild(document.createTextNode(part));
      });
      box.appendChild(p);
      if (i === 0 && t.list) { var ul = make('ul'); t.list.forEach(function (l) { ul.appendChild(make('li', '', l)); }); box.appendChild(ul); }
    });
    if (t.link) { var a = make('a', 'link', t.link[0]); a.href = t.link[1]; a.addEventListener('click', function () { shut(false); }); box.appendChild(a); }
    log.appendChild(box);
    if (t.next.length) {
      var row = make('div', 'chat__next');
      t.next.map(topic).forEach(function (n) {
        var b = make('button', '', n.ask); b.type = 'button';
        b.addEventListener('click', function () { say(n.ask, n); if (!touch) input.focus(); });
        row.appendChild(b);
      });
      log.appendChild(row);
    }
  }

  function say(question, known) {
    Array.prototype.forEach.call(log.querySelectorAll('.chat__next'), function (n) { n.remove(); });
    var mine = make('p', 'chat__q', question);
    log.appendChild(mine); toEnd(mine);
    var answer = known || find(question);
    if (still) { reply(answer); toEnd(mine); return; }
    var dots = make('p', 'chat__dots'); dots.setAttribute('aria-hidden', 'true');
    dots.appendChild(make('i')); dots.appendChild(make('i')); dots.appendChild(make('i'));
    log.appendChild(dots); busy++;
    setTimeout(function () { dots.remove(); busy--; reply(answer); toEnd(mine); }, 450);
  }

  function show() {
    open = true; panel.inert = false; panel.classList.add('is-open');
    document.body.classList.add('chat-open'); button.setAttribute('aria-expanded', 'true');
    if (!begun) {
      begun = true;
      reply({ say: ['Hello. Ask me about our services, prices or how we work.'], next: ['services', 'price', 'process', 'examples'] });
    }
    (touch ? $('.chat__close') : input).focus({ preventScroll: true });
  }
  function shut(refocus) {
    if (!open) return;
    open = false; panel.inert = true; panel.classList.remove('is-open');
    document.body.classList.remove('chat-open'); button.setAttribute('aria-expanded', 'false');
    if (refocus) button.focus({ preventScroll: true });
  }

  button.addEventListener('click', function () { if (open) shut(true); else show(); });
  $('.chat__close').addEventListener('click', function () { shut(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) shut(true); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q || busy) return;
    input.value = ''; say(q);
  });

  // Keeps the panel above the on-screen keyboard on phones and iPads.
  var view = window.visualViewport;
  if (view) {
    var fit = function () {
      panel.style.setProperty('--kb', Math.max(0, Math.round(window.innerHeight - view.height - view.offsetTop)) + 'px');
      panel.style.setProperty('--vh', Math.round(view.height) + 'px');
    };
    view.addEventListener('resize', fit); view.addEventListener('scroll', fit); fit();
  }
})();
