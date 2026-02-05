
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Ticket, Globe, Zap, Music, MapPin, Menu, X, Calendar, Play, 
  ChevronLeft, ChevronRight, Users, Facebook, Instagram, Sparkles, Quote,
  ArrowRight, Award, Map, Info, User, Mic2, MessageSquareText, CheckCircle2, Camera,
  ExternalLink, Newspaper, ArrowUpRight, Leaf, Coins, Monitor, BookOpen, Heart, Globe2, Lightbulb,
  Pen, Tv
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ArtistCard from './components/ArtistCard';
// Add missing import for AIChat component
import AIChat from './components/AIChat';
import { Artist } from './types';

// Workshop Team Data
const WORKSHOP_TEAMS = [
  { name: 'CRIOLLO', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770216324/DSC07959_myxqhi.jpg' },
  { name: 'TRINTARIO', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770216324/DSC07961_cwj85v.jpg' },
  { name: 'FORASTERO', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770216322/DSC07957_bppkae.jpg' },
  { name: 'PORCELANA', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213796/DSC07954_o7bs0x.jpg' },
  { name: 'NACIONAL', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770216325/DSC07973_ducmo1.jpg' },
];

// Team Data
const TEAM_DATA = [
  { name: 'BREECH ASHER HARANI', role: 'Facilitation & Direction', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770299692/PORTRAIT_BREECH_HARANI_zw9q92.jpg' },
  { name: 'AIMEE GUINITA', role: 'Coordination & Communication', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770299679/606387787_2877201926005314_5790614506119278069_n_mazk3p.jpg' },
  { name: 'DARYLL DARIUS MARAVILLA', role: 'Photography & Videography', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770299679/492411545_2161124104333707_6279736443453759473_n_etbgtw.jpg' },
  { name: 'KIRSTEN KANE ROSA', role: 'Communication & Management', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770299443/472886928_1545051606203237_2814949893490052956_n_urdohw.jpg' },
  { name: 'ISH BUENA', role: 'Consultation & Support', image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770299693/DSC08379_kwpae6.jpg' },
];

// Unified Fellows Data
const FELLOWS_DATA = [
  { name: "AVON SINAJON-BUHAY", role: "BUSINESS & GOVERNANCE", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203071/AVON_SINAJON-BUHAY_rtlecd.jpg", bio: "Passionate about bridging the gap between local governance and creative industries, Avon focuses on sustainable economic policies for Mindanao's agricultural sector." },
  { name: "RICK GABRIEL OLIMPUS", role: "FOOD TECHNOLOGY & INNOVATION", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203075/RICK_GABRIEL_OLIMPUS_fshgyr.jpg", bio: "A young student of food science exploring the potential of Davao cacao and other crops in Mindanao to create functional, health-focused local food derivatives." },
  { name: "REICZA GENE LANGAHIN", role: "LITERARY JOURNALISM", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203074/REICZA_GENE_LANGAHIN_pzcjub.jpg", bio: "Dedicated to storytelling that centers the voices of local farmers, documenting important human stories behind the harvest." },
  { name: "GLENN MAGALLANO", role: "PHOTOGRAPHY & CREATIVE ADVOCACY", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203072/GLENN_MAGALLANO_xgm0gz.jpg", bio: "Capturing the intersection of art, culture and everyday life in Davao City, Glenn's lens advocates for the visibility of local scenes through creativity." },
  { name: "KRIZZY JOYCE DAUGDAUG", role: "E-SPORTS", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203073/KRIZZY_JOYCE_DAUGDAUG_rswqne.jpg", bio: "Redefining digital spaces, Krizzy explores how e-sports communities can be leveraged for social advocacy and environmental awareness in the Philippines." },
  { name: "ADRIAN DELES", role: "MULTIMEDIA ARTS", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203071/ADRIAN_DELES_kzporz.jpg", bio: "A multidisciplinary artist who organizes immersive and impactful social initiatives for students and young people of Davao City to raise awareness on important social and environmental issues." },
  { name: "MARC JERICHO GANABAN", role: "DEVELOPMENTAL COMMUNICATION", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203073/MARC_JERICHO_GANABAN_lv3zv2.jpg", bio: "Focused on grassroots communication strategies, Marc works to simplify complex agricultural climate data for small-scale farming communities." },
  { name: "RENELYN BARBARONA", role: "BROADCAST journalism", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203074/RENELYN_BARBARONA_vre2aa.jpg", bio: "An expert of the airwaves, Renelyn amplifies social, cultural, environmental and agricultural issues through broadcast reporting, bringing important issues to the forefront of public discourse." },
  { name: "GELLIE MAE DACAY", role: "STEM EDUCATION", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203072/GELLIE_MAE_DACAY_t9bsen.jpg", bio: "Integrating STEM education with agriculture and environment, Gellie teaches young students the scale of the changing climate and the importance of preserving local biodiversity." },
  { name: "ENJILLE MORY SEBANDAL", role: "CONTENT CREATION", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203073/ENJILLE_MORY_SEBANDAL_jbhmtt.png", bio: "A digital storyteller crafting viral contents that celebrates Davao's culture and heritage for local and global audiences." },
  { name: "JOMARI DAVE PAJE", role: "CONTENT CREATION", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203073/JOMARI_DAVE_PAJE_asjcgw.jpg", bio: "Using social media as a tool for storytelling, Jomari builds community-driven narratives through drama and comedy for the local communities in Davao City." },
  { name: "PAUL MARTIN ACOL", role: "MEDIA ARTS EDUCATION", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203074/PAUL_MARTIN_ACOL_mkgyru.jpg", bio: "Educating the next generation of creators, Paul integrates relevant themes into media arts education to foster stewardship through art." },
  { name: "RICHARD ARELLANO", role: "FILM & ARTS ADVOCACY", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203074/RICHARD_ARELLANAO_ibmpio.jpg", bio: "A filmmaker dedicated to the cinematic portrayal of Mindanao's stories, blending art with active advocacy." },
  { name: "ALTHEA GEANNE CAGAS", role: "SOCIAL ADVOCACY", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203071/ALTHEA_GEANNE_CAGAS_nxdywi.jpg", bio: "Leading social interventions that empower youth, Althea fosters volunteerism to tackle social issues affecting the locality." },
  { name: "ALECS MARI BALLARTA", role: "VISUAL ARTS", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203071/ALECS_MARI_BALLARTA_rajjvr.jpg", bio: "A visual artist whose works are in the intersection of digital art, illustration and animation that explore themes of pop culture and local culture." },
  { name: "SHIELA MARIE BIANCA LARA BORJA", role: "THEATER ARTS", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203075/SHIELA_MARIE_BIANCA_LARA_BORJA_uhppdo.jpg", bio: "Bringing stories to life on stage, Shiela develops theatrical performances that dramatize stories for both drama and comedy." },
  { name: "APRIL MAE CADUNGOG", role: "DEVELOPMENTAL COMMUNICATION", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203071/APRIL_MAE_CADUNGOG_vy9iyw.jpg", bio: "Bridging the gap between research and practice, April develops communication frameworks to help local farmers." },
  { name: "ALDWIN HARVEY BANTILES", role: "FILMMAKING", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203073/ALDWIN_HARVEY_BANTILES_sh9lye.jpg", bio: "Focusing on the visual poetry of important cultural moments, Aldwin's films explore the beauty of local communities." },
  { name: "JORENZ NICOSIA", role: "PHOTOJOURNALISM", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203073/JORENZ_NECOSIA_dmarzh.jpg", bio: "A photojournalist capturing the raw, unedited reality of local farmlands and agricultural industries in Davao City as an important tool for information drive." },
  { name: "CHARLENE MAMPARO", role: "MUSIC", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203071/CHARLENE_MAMPARO_n8ojry.jpg", bio: "A beauty queen and rapper who uses her own experiences to compose songs that highlights Davao pride." },
  { name: "ELLIOT DIMASUHID", role: "ANTHROPOLOGY", image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770203072/ELLIOT_DIMASUHID_flfbe5.jpg", bio: "An anthropologist-in-training, Elliot uses his skills in journalism and multimedia arts to advocate human rights." }
];

// Fellowship Activities Data
const FELLOWS_ACTIVITIES: Artist[] = [
  { 
    id: '1', 
    name: 'SCREENING & OPEN FORUM', 
    genre: 'LEARNING & UNLEARNING', 
    day: 'FRI 23', 
    image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770205136/DSC07704_xzhajo.jpg',
    description: 'Thoughtful learning and engagement through the power of film and personal stories of people from the ground.',
    location: "Aulson's Cafe, Juna Subd.. Davao City",
    outcome: "The screening and open forum transformed the film from a story watched into a shared agenda for action, aligning youth, farmers, creatives, and stakeholders around concrete next steps for the future of Davao cacao, and turning reflection into collective responsibility.",
    gallery: [
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770204972/DSC07584_hipfj8.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770205000/DSC07582_icru9a.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770204975/DSC07592_o3m4mc.jpg'
    ],
    extendedGallery: [
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208674/DSC07791_aps7nq.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208910/DSC07588_uaownd.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208906/DSC07628_yfjwtv.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208768/DSC07689_nowofv.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208672/DSC07757_mczlhl.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208672/DSC07735_munzh4.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208672/DSC07774_ygboud.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208670/DSC07748_jxcemd.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208669/DSC07733_xgxsvm.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208668/DSC07720_dqewwi.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208667/DSC07667_kfjwjd.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208667/DSC07652_kicnmb.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208427/DSC07559_i8wmgj.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208386/DSC07573_yrft8b.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208266/DSC07484_agnlsd.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208247/DSC07512_fk3ia6.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208227/DSC07521_havb2z.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208171/DSC07469_kqpvex.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208170/DSC07541_udq7ap.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208171/DSC07548_q0ix2s.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208169/DSC07528_rp5065.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208168/DSC07519_ktdwf9.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208168/DSC07508_gwvobz.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770208167/DSC07476_wyyhmx.jpg'
    ],
    speakers: [
      {
        name: "ORLANDO SAMSON JR",
        subtext: "Farm manager, Cacao Culture",
        image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770207446/DSC07761_snkqkp.jpg"
      },
      {
        name: "FE OGUIO",
        subtext: "Davao City Agriculturist Office",
        image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770207471/DSC07782_opybjj.jpg"
      },
      {
        name: "WIT HOLGANZA",
        subtext: "President, Cacao City",
        image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770207479/DSC07766_zt4djo.jpg"
      }
    ],
    takeaways: [
      "Cacao is not just a crop, it is culture, livelihood, and future.",
      "The future of cacao depends on people, not just production. Farmers, youth, and communities must be at the center of solutions.",
      "Youth are not too early, we are right on time. Young people have the power to shape systems, narratives, and policies now.",
      "Sustainability must be practical, not just ideal. It has to work for farmers on the ground, not only in reports and campaigns.",
      "Creativity is a form of climate action. Storytelling, media, and art can shift mindsets and influence real change.",
      "Listening is as important as innovating. Co-creation starts with respect for lived experience and local knowledge.",
      "Local cacao stories matter globally. What happens in Davao is connected to global food systems and climate futures.",
      "Collaboration is stronger than competition. Real impact happens when sectors, disciplines, and generations work together.",
      "The fellowship is a starting point, not the end. What we build next is where the real work begins.",
      "Stewardship is the long game. Caring for cacao means committing to people and the land beyond our own timelines."
    ]
  },
  { 
    id: '2', 
    name: 'CREATIVE ADVOCACY WORKSHOP', 
    genre: 'CREATIVITY & ADVOCACY', 
    day: 'FRI 23', 
    image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770205400/DSC07899_dicvps.jpg',
    introduction: "The Creative Advocacy Workshop is a space where storytelling meets action. Led by fellowship facilitator and filmmaker Breech Asher Harani, the workshop invites fellows to explore how creative mediums can be used to advocate for social, environmental, and community-rooted change.\nDrawing from real-world experience in conservation storytelling and youth-led movements, the session challenges fellows to move beyond awareness and toward impact while shaping stories that not only inspire, but also influence systems, policies, and futures.",
    description: 'Through storytelling exercises and real advocacy examples, participants learn how to craft messages that connect with audiences, influence decision-makers, and drive meaningful change.',
    location: "Aulson's Cafe, Juna Subd., Davao City",
    gallery: [
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213797/DSC07935_a2q9r8.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213792/DSC07966_yrxfzj.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770216347/DSC07978_a8i1e5.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213791/DSC07976_vgemjh.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213790/DSC07979_s354eh.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213782/DSC07887_o2819f.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213786/DSC07963_vai84u.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213785/DSC07949_ibg0pf.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213783/DSC07947_izscob.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213780/DSC07920_oucuoj.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213779/DSC07925_i1uarp.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213779/DSC07914_bwahpo.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213776/DSC07877_ikjbjn.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213778/DSC07865_j7lxpu.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213775/DSC07893_lbfgeg.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213773/DSC07883_q0okcy.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213756/DSC07856_lra6bs.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213769/DSC07867_j5yqla.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213757/DSC07836_umsf0j.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770213756/DSC07830_yx8zvo.jpg'
    ],
    outcome: 'Fellows developed the ability to translate their ideas, values, and advocacies into clear, compelling narratives using creative communication as a strategic tool.\n\nFellows were organized into five teams and collaboratively brainstormed advocacy ideas, strengthening teamwork and camaraderie while sharpening their ability to co-create outputs for the fellowship.'
  },
  { 
    id: '3', 
    name: 'CACAO CULTURE IMMERSION', 
    genre: '3 FOR 3 CHALLENGE', 
    day: 'SAT 24', 
    image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770204585/DSC08078_mfufcf.jpg',
    introduction: 'The second day of the fellowship brings fellows beyond the venue and into the streets of Davao City, where cacao and chocolate are lived, tasted, and shared. Through firsthand encounters with local makers, spaces, and stories, fellows discover how cacao culture shapes the city’s identity to ground their creative work in place, people, and everyday experience.',
    description: 'The 3 for 3 Challenge pushes fellows to think fast, collaborate deeply, and create with intention. With only ₱3,000 in their pockets and just 3 hours on the streets of Davao City, teams were challenged to transform limited resources and real-world encounters into bold, creative outputs rooted in place and urgency.',
    location: 'Downtown Davao City',
    outcome: 'Fellows strengthened their capacity for creative problem-solving by working under real-world constraints of time, budget, and environment. Through rapid collaboration and on-the-ground decision-making, they demonstrated adaptability, resourcefulness, and teamwork that transform everyday encounters on the streets of Davao City into creative outputs with clear intent and direction.',
    gallery: [
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219582/DSC08100_bczg23.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219580/DSC08094_kaekje.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219578/DSC08088_phnkmm.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219576/DSC08070_y8qsjq.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219576/DSC08081_vfz5uk.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219574/DSC08049_blo7xh.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219570/DSC08043_czz4vc.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219570/DSC08018_kmgjsg.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219569/DSC08032_k35ejc.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219568/DSC08003_o5i0o7.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219567/DSC08000_ck47gi.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770219568/DSC07986_e7oing.jpg'
    ]
  },
  { 
    id: '4', 
    name: 'CO-CREATION', 
    genre: 'YOUTH COLLABORATION', 
    day: 'SAT 24', 
    image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770204585/DSC08124_qllpae.jpg',
    introduction: 'Drawing from their immersion, conversations, and lived experiences, fellows work collaboratively to develop creative outputs that reflect the realities, tensions, and possibilities within the cacao ecosystem. This session is a space for making, where storytelling, design, media, and experimentation come together. Guided by shared purpose rather than fixed answers, fellows transform insights into tangible works that speak to community, culture, and the future.',
    description: 'CONNECT . COLLABORATE . CREATE',
    location: 'MEETING GROUNDS CAFE, DAVAO CITY',
    outcomePoints: [
      { title: "TANGIBLE CREATIVE OUTPUTS", desc: "Fellows produce artworks, prototypes, stories, or media pieces that reflect insights from their immersion." },
      { title: "COLLABORATIVE PROBLEM SOLVING", desc: "Fellows learn to work across perspectives, co-designing solutions and ideas rooted in real-world contexts." },
      { title: "APPLIED INSIGHTS", desc: "Observations and learnings from the field are translated into concrete creative expressions." },
      { title: "SKILL DEVELOPMENT", desc: "Fellows strengthen creative, technical, and storytelling skills through hands-on creation." },
      { title: "COMMUNITY ENGAGEMENT", desc: "Outputs are designed to resonate with and engage local communities or audiences." },
      { title: "INNOVATIVE THINKING", desc: "Fellows experiment with new ideas, formats, and approaches to address challenges in the cacao ecosystem." },
      { title: "PORTFOLIO OF WORK", desc: "Fellows leave with visible, sharable outputs that demonstrate their learning and creativity." }
    ],
    gallery: [
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224372/DSC08227_syg6mb.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224370/DSC08214_zsffj6.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224368/DSC08211_hw6gdu.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224364/DSC08209_sg23eb.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224360/DSC08199_ozmrsn.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224359/DSC08197_qy76jc.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224358/DSC08192_pblpa0.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224355/DSC08187_vsuhwr.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224354/DSC08183_nrob8g.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224352/DSC08181_wfxuwc.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224350/DSC08176_zzmj2h.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224349/DSC08168_uh7twl.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224349/DSC08169_uxcdnl.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224345/DSC08165_yqg0ve.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224344/DSC08160_dmry64.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224340/DSC08159_jfpunc.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224340/DSC08158_wv60mg.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224339/DSC08144_fobgzw.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770224338/DSC08153_bs9goj.jpg',
      'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770223965/DSC08131_y8yo47.jpg'
    ]
  },
  { 
    id: '5', 
    name: 'CREATIVE OUTPUT PRESENTATION', 
    genre: 'ART & STORYTELLING', 
    day: 'SUN 25', 
    image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770204654/DSC08571_emggdh.jpg',
    introduction: 'This marks the moment where ideas become tangible. After days of learning, collaboration, and experimentation, our fellows take the stage to share the stories, concepts, and creative works they developed throughout the fellowship. Each presentation reflects their unique voice and vision for the future of cacao, sustainability, and youth-led change, turning inspiration into action and imagination into impact.',
    description: 'Make youth voices visible by showing how creativity can spark conversations, inspire action, and contribute to shaping a more sustainable and inclusive future for cacao and the communities behind it.',
    location: 'CASA SPOONFUL, DAVAO CITY',
    outcomePoints: [
      { title: "CREATIVE TRANSLATION", desc: "Fellows successfully translate their learning into tangible creative outputs." },
      { title: "VOICE AMPLIFICATION", desc: "Youth voices and perspectives on cacao, sustainability, and community are amplified." },
      { title: "PRESENTATION SKILLS", desc: "Fellows strengthen their storytelling, pitching, and public presentation skills." },
      { title: "SHARED ACHIEVEMENT", desc: "A shared sense of achievement and confidence is built among the fellows." },
      { title: "ADVOCACY SHOWCASE", desc: "The fellowship culminates in a collective showcase of youth-led innovation and advocacy." }
    ],
    teams: [
      {
        name: 'TEAM FORASTERO',
        images: [
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257246/DSC08381_wxtgyd.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257245/DSC08357_akjpxb.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257246/DSC08385_ksxnxx.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257247/DSC08394_vkzajf.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257299/DSC08582_twbtkg.jpg'
        ],
        extraImage: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770260238/Screenshot_2026-02-05_091136_aw41kl.png',
        extraTitle: 'TASTE YOUR ORIGIN (POSTER)',
        extraDescription: 'Team Forastero composed of fellows Paul Martin Acol, Alecs Mari Ballarta, Krizzy Daugdaug and Jorenz Nicosia created a series of posters celebrating Davao chocolate as a proudly local, world-class product through bold visuals and playful storytelling. Each poster features a hand holding cacao or chocolate at the center, symbolizing a personal connection between people and the origin of what they consume.\n\nThe warm orange and deep cocoa tones reflect the richness of cacao while handwritten doodles and notes surround the product, highlighting key messages that speaks of Davao cacao\'s unique qualities. The phrase “Taste your origin.” anchors the campaign, inviting audiences to see chocolate not just as a treat, but as a story of place, culture, and community.\n\nOverall, the creative output positions Davao as the Chocolate Capital, promoting pride, awareness, and appreciation for locally grown cacao through a modern, youth-driven visual style.'
      },
      {
        name: 'TEAM NACIONAL',
        images: [
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257394/DSC08473_niceal.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257459/DSC08453_zcfdnf.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257393/DSC08370_jbpycn.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257394/DSC08564_supvl9.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257393/DSC08356_wz11fx.jpg'
        ],
        extraLink: 'https://youtu.be/sM1lthaLqH8?si=vpmeCLQaYC_peWb2',
        extraThumbnail: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770262351/Screenshot_2026-02-05_113208_qpnbuf.png',
        extraTitle: 'ISANG ARAW (MUSIC VIDEO)',
        extraDescription: 'This music video created by fellows Enjille Mory Sebandal, Reicza Gene Langahin, Renelyn Barbarona and Althea Geanne Cagas captures the energy and collective spirit of the fellowship through a vibrant blend of performance, storytelling, and place-based visuals. Inspired by the viral tiktok song in the Philippines \'Ale\' by Richard Reynoso and The Bloomfields, the video weaves together scenes of youth expression and community spaces.\n\nThe fellows translate their advocacy into music by turning messages about sustainability, local pride, and youth empowerment into a fun experience. The piece also raises awareness that Davao City is more than just about durian, it is also home to thriving cacao farms and world-class chocolates.\n\nOverall, the video functions as both a creative showcase and an advocacy anthem, demonstrating how music can amplify youth voices and invite audiences to feel, not just understand, the story of Davao cacao and the future the fellows are imagining together.'
      },
      {
        name: 'TEAM TRINITARIO',
        images: [
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257549/DSC08402_dhopfb.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257547/DSC08327_hafipm.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257547/DSC08431_dr525n.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257548/DSC08463_i9bkhb.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257549/DSC08482_xvcvqn.jpg'
        ],
        extraImages: [
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770266243/5_kw4ufg.png',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770266328/1769321346550_yljosq.png',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770265155/Screenshot_2026-02-05_121835_l0rkhs.png'
        ],
        extraVideoLinks: [undefined, undefined, "https://youtube.com/shorts/_xYx-zuAcjo"],
        extraTitle: 'CACALM (INFOGRAPHIC, POSTER, ANIMATION)',
        extraDescription: 'This infographic explores Sikwate (traditional chocolate drink) as a bridge between tradition and modernity in Davao City. Through a collage of café scenes, karenderya preparations, and close-up food photography, the visuals highlight how the same cacao drink lives in two distinct spaces: refined café counters and everyday roadside tables.\n\nThe narrative emphasizes the ritual behind every cup; carefully measured and steamed in modern cafés, and lovingly prepared by practiced hands in local eateries, often served with puto maya wrapped in banana leaves. The contrast shows that while presentation and setting evolve, the cultural meaning and shared experience remain constant.\n\nThese outputs by Rick Gabriel Olimpus, Avon Sinajon-Buhay, Richard Arellano and Adrian Deles present Sikwate as a source of comfort and grounding. The fellows also created a short animation illustrating the journey from cacao bean to chocolate drink, helping audiences understand the process behind every cup. Together, the visuals and text position Sikwate as more than a drink, it is a symbol of memory and community connecting generations and lifestyles through cacao.'
      },
      {
        name: 'TEAM CRIOLLO',
        images: [
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257614/DSC08442_vk5hxp.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257614/DSC08364_fms4ig.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257615/DSC08449_s6qvha.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257616/DSC08556_fe537c.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257615/DSC08576_if4z80.jpg'
        ],
        extraLink: 'https://youtu.be/Z6hXm4nI3RU',
        extraThumbnail: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770268211/Screenshot_2026-02-05_130950_pekwu1.png',
        extraTitle: 'PARA SA BAG-ONG ADLAW. CACAO (INFOMERCIAL)',
        extraDescription: `This video is a creative output by our fellows Glenn Magallano, Aldwin Harvey Bantiles, Gellie Mae Dacay and April Mae Cadungog that highlights cacao as a delicious and healthier alternative to coffee and other caffein-rich beverages. It explores the surprising health benefits of cacao, from boosting energy to supporting overall well-being, all while keeping the message fun and engaging.\n\nThrough humor, storytelling, and relatable visuals, the video inspires viewers to rethink their daily routines and consider cacao as a positive, nourishing choice. The piece balances entertainment and education, making wellness approachable and enjoyable for all.\n\nBeyond its content, this video reflects the creativity, curiosity, and innovative spirit of our youth co-creators. It demonstrates how the fellows use media to express ideas, spark conversations, and inspire meaningful change, turning knowledge about cacao into an experience that’s both entertaining and impactful.`
      },
      {
        name: 'TEAM PORCELANA',
        images: [
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257741/DSC08516_y5ts71.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257742/DSC08578_jyhxse.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257742/DSC08524_ihuzug.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257740/DSC08316_acsvdv.jpg',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770257741/DSC08372_b0unug.jpg'
        ],
        extraImages: [
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770269116/Screenshot_2026-02-05_132407_uvt9rg.png',
          'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770269113/Screenshot_2026-02-05_132449_okkbgo.png'
        ],
        extraVideoLinks: ['https://youtu.be/9IU2ABlg-KA', 'https://youtu.be/fNL2Euk5T7I'],
        extraTitle: 'PADAYON KAKAW (COMEDY-DRAMA SKIT & RAP VIDEO)',
        extraDescription: `These creative outputs by our fellows Shiela Marie Bianca Lara Borja, Marc Jericho Ganaban, Jomari Dave Paje, Elliot Dimasuhid and Charlene Mamparo celebrate culture and community in Davao City. The first video tells the heartfelt story of a daughter learning from her mother about the journey of chocolate drinks and the dedication of cacao farmers who make it all possible. Through storytelling and emotion, it highlights the hard work, resilience, and care behind every cup of cacao, connecting audiences to the people who sustain this rich tradition.\n\nThe second video is an energetic music video featuring Charlene Mamparo performing her original rap song “Amadabawenya,” a vibrant song promoting Davao pride. With catchy lyrics, Charlene showcases the city’s spirit and culture, turning local pride into a creative and entertaining expression.\n\nTogether, these works reflect the creativity and insight of our youth co-creators. They demonstrate how storytelling, music, and media can honor heritage, inspire appreciation, and celebrate the people, places, and traditions that make Davao unique.`
      }
    ]
  },
  { 
    id: '6', 
    name: 'AWARD CEREMONY', 
    genre: 'EXCELLENCE & LEADERSHIP', 
    day: 'SUN 25', 
    image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770204654/DSC08622_rvx639.jpg',
    introduction: `The Award Ceremony marks the culmination of the Cacao Futures: A Youth Co-Creation Fellowship. This is a moment to honor the creativity, collaboration, and dedication of the fellows after days of learning, exploration, and co-creation. This celebration recognizes the powerful stories and ideas brought to life through their creative outputs, each reflecting unique perspectives on cacao, culture, and community.

Rather than ranking winners, the awards were thoughtfully designed to celebrate the spirit, message, and impact behind each project. Every creative output was recognized for what it conveyed, its voice, purpose, and contribution to the shared vision of a more sustainable and creative future for Davao’s cacao and chocolate industry.

The ceremony also marked an important milestone as all fellows received their Certificates of Completion, celebrating not only what they produced, but the journey they took together. It was a proud and meaningful closing to a fellowship rooted in collaboration, creativity, and youth-led change.`,
    description: 'Fellows were recognized not by who is best and who is not, but by how their creative outputs made us feel and the message it beautifully conveyed.',
    location: 'CASA SPOONFUL, DAVAO CITY',
    outcome: 'The Award Ceremony affirmed that youth storytelling is a powerful tool for public awareness and community engagement. By recognizing impact over competition, the event elevated diverse narratives on cacao, sustainability, and local culture. This demonstrates how creative media can translate complex food systems and farmer realities into accessible, human-centered stories that inspire dialogue and action.',
    outcomeImage: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770296793/DSC08794_g0yl9c.jpg',
    awards: [
      {
        title: 'SHARED FIRE AWARD - Team Criollo',
        description: 'For igniting collective feeling, dialogue, and inspiration among the fellows with the power of storytelling',
        image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770296412/DSC08609_mjp8bp.jpg'
      },
      {
        title: 'ROOTS AND ROUTES AWARD - Team Trinitario',
        description: 'For honoring origins while pointing toward new possibilities for the future of Davao cacao and chocolate.',
        image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770296412/DSC08640_ihb4mv.jpg'
      },
      {
        title: 'ALCHEMY AWARD - Team Porcelana',
        description: 'For transforming limited time and resources into something meaningful and impactful.',
        image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770296412/DSC08656_xazwln.jpg'
      },
      {
        title: 'VOICES THAT LINGER AWARD - Team Nacional',
        description: 'For a story or moving images that stays with us long after it’s seen because of its beautiful message.',
        image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770296412/DSC08691_aplwt6.jpg'
      },
      {
        title: 'SEEDS OF THE FUTURE AWARD - Team Forastero',
        description: 'For planting the most compelling vision of what cacao futures could become.',
        image: 'https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770296413/DSC08710_qz1jic.jpg'
      }
    ]
  },
];

const FELLOWS_TESTIMONIALS = [
  { id: 't1', name: "ENJILLE MORY SEBANDAL", role: "CONTENT CREATION", quote: "Davao is rightfully recognized as the Cacao and Chocolate Capital of the Philippines, and I am committed to sharing this story and pride through meaningful engagement and responsible use of social media.", image: FELLOWS_DATA[9].image },
  { id: 't2', name: "AVON SINAJON-BUHAY", role: "BUSINESS & GOVERNANCE", quote: "We need artists and creative thinkers in government, not as decoration, but as decision-makers. Because the futures we are shaping demand imagination, empathy, and the courage to see beyond numbers and reports.", image: FELLOWS_DATA[0].image },
  { id: 't3', name: "ALECS MARI BALLARTA", role: "VISUAL ARTS", quote: "This was a nerve-wracking situation for an introvert like me. Still, I made the decision to let myself be out there and experience it. One of the best decisions I made this year!", image: FELLOWS_DATA[14].image },
  { id: 't4', name: "ALTHEA GEANNE CAGAS", role: "SOCIAL ADVOCACY", quote: "Is there really Cacao here? The answer is a resounding YES! But a heavy question lingered: Why do we export our best, when we, the stewards of this land haven't even fully known or tasted the abundance of our own Cacao?", image: FELLOWS_DATA[13].image },
  { id: 't5', name: "REICZA GENE LANGAHIN", role: "LITERARY JOURNALISM", quote: "Great things always come when you step out of your comfort zone, and it's been years since I've done something like this.", image: FELLOWS_DATA[2].image },
  { id: 't6', name: "RICK GABRIEL OLIMPUS", role: "FOOD TECHNOLOGY & INNOVATION", quote: "I am truly grateful to be part of an activity where I am surrounded by people who share the same intentions and passion. Knowing that I am the youngest here feels both humbling and empowering. It strengthens my confidence for the future.", image: FELLOWS_DATA[1].image },
  { id: 't7', name: "MARC JERICHO GANABAN", role: "DEVELOPMENTAL COMMUNICATION", quote: "Truly an eye opener, not just on art, not just on agriculture, but it is about LIFE and what it should be; Complex, Colorful and Meaningful!", image: FELLOWS_DATA[6].image },
  { id: 't8', name: "GLENN MAGALLANO", role: "PHOTOGRAPHY & CREATIVE ADVOCACY", quote: "Thank you for the camaraderie, the stunning program outputs, and the wonderful minds you all so generously shared. Thanks for the laughter, the labor, and the learning. Every exchange felt like a seed planted.", image: FELLOWS_DATA[3].image },
];

const PRESS_DATA = [
  {
    id: 'p1',
    label: "FEATURED",
    image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770210047/625196857_1360605009441044_1236689873217923357_n_snffhz.jpg",
    link: "https://www.sunstar.com.ph/davao/preserving-cacao-industry-through-youth-storytelling"
  },
  {
    id: 'p2',
    label: "COVERAGE",
    image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770210045/593311074_1363333865838975_2468259804731469177_n_kwd5tz.jpg",
    link: "https://www.instagram.com/p/DUCRNrMAXV8/"
  },
  {
    id: 'p3',
    label: "SPOTLIGHT",
    image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770210044/595230137_24781847444828539_7944412953177408107_n_ccxdfz.jpg",
    link: "https://www.facebook.com/reel/27300015499609187/"
  }
];

const ADDITIONAL_PRESS_PHOTOS = [
  {
    image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770210042/494643885_1281788100617181_5148822452676074449_n_kdowy8.jpg",
    link: "https://www.facebook.com/MindanaoTimes/posts/pfbid0HhK6fLA9TCPNCnwoFpXmD21cAMAco316oo1fxAavrbTMt41kLTCEMxXqj8E31tEwl"
  },
  {
    image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770209988/531915948_122133070202887947_7163758898229695368_n_qjtzyj.jpg",
    link: "https://www.facebook.com/61576638412953/posts/122163701786887947/?rdid=2J1dUfN5y4pEGsxs#"
  },
  {
    image: "https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770210042/594068041_1360804692758559_7333653721724701306_n_hozfk5.jpg",
    link: "https://www.facebook.com/story.php?story_fbid=1404415521730809&id=100064871220762&rdid=X53pEZPYsZi8HPz3#"
  }
];

const GALLERY_FELLOWS = FELLOWS_DATA.map((fellow, i) => ({
  id: `fellow-${i}`,
  image: fellow.image,
  name: fellow.name,
  role: fellow.role,
  bio: fellow.bio
}));

const SCROLLING_TEXT = " CACAO . CHOCOLATES . FARMING . AGRICULTURE . SUSTAINABILITY . ART . CREATIVITY . IMPACT . YOUTH ";

const InstagramReel = ({ url }: { url: string }) => {
  useEffect(() => {
    // @ts-ignore
    if (window.instgrm) {
      // @ts-ignore
      window.instgrm.Embeds.process();
    }
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative group w-full"
    >
      <div className="absolute -inset-[1px] bg-gradient-to-b from-[#fbbf24]/40 to-transparent rounded-[2.5rem] blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="relative bg-[#0a0504] rounded-[2.4rem] overflow-hidden border border-white/5 shadow-2xl transition-all duration-500 group-hover:scale-[1.01] group-hover:border-[#fbbf24]/20">
        <div className="p-0.5">
          <blockquote 
            className="instagram-media" 
            data-instgrm-permalink={`${url}?utm_source=ig_embed&amp;utm_campaign=loading`}
            data-instgrm-version="14" 
            style={{ 
              background: '#000', 
              border: '0', 
              margin: '0', 
              padding: '0', 
              width: '100%',
              borderRadius: '2.2rem'
            }}
          >
          </blockquote>
        </div>
      </div>
    </motion.div>
  );
};

const VideoHighlight = ({ videoUrl, thumbnailUrl, title, linkUrl }: { videoUrl?: string; thumbnailUrl?: string; title?: string; linkUrl?: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // If a direct link is provided, prioritize it as the click action
  if (linkUrl) {
    return (
      <motion.a 
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.005 }}
        className="relative aspect-video w-full rounded-[2rem] overflow-hidden border border-white/20 cursor-pointer shadow-xl bg-black group block"
      >
        <img src={thumbnailUrl} alt={title || "Video Preview"} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-[#fbbf24]/90 flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.6)] group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 md:w-12 md:h-12 fill-current ml-1" />
          </div>
        </div>
      </motion.a>
    );
  }

  // Otherwise, handle inline playback
  if (isPlaying || !thumbnailUrl) {
    return (
      <div className="aspect-video w-full rounded-[2rem] overflow-hidden border border-white/20 shadow-xl bg-black">
        <iframe 
          src={`${videoUrl}${videoUrl?.includes('?') ? '&' : '?'}autoplay=1`}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <motion.div 
      whileHover={{ scale: 1.005 }}
      className="relative aspect-video w-full rounded-[2rem] overflow-hidden border border-white/20 cursor-pointer shadow-xl bg-black group"
      onClick={() => setIsPlaying(true)}
    >
      <img src={thumbnailUrl} alt={title || "Video Preview"} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-[#fbbf24]/90 flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.6)] group-hover:scale-110 transition-transform">
          <Play className="w-8 h-8 md:w-12 md:h-12 fill-current ml-1" />
        </div>
      </div>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [selectedFellow, setSelectedFellow] = useState<any | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % FELLOWS_TESTIMONIALS.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [testimonialIndex]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  const navigateArtist = (direction: 'next' | 'prev') => {
    if (!selectedArtist) return;
    const currentIndex = FELLOWS_ACTIVITIES.findIndex(a => a.id === selectedArtist.id);
    let nextIndex = direction === 'next' 
      ? (currentIndex + 1) % FELLOWS_ACTIVITIES.length 
      : (currentIndex - 1 + FELLOWS_ACTIVITIES.length) % FELLOWS_ACTIVITIES.length;
    setSelectedArtist(FELLOWS_ACTIVITIES[nextIndex]);
  };

  const navLinks = [
    { name: 'MANIFESTO', id: 'experience' },
    { name: 'FELLOWS', id: 'fellows' },
    { name: 'ACTIVITES', id: 'lineup' },
    { name: 'FILM', id: 'film-movement' },
    { name: 'PRESS', id: 'press' },
    { name: 'VIDEO', id: 'journey' },
    { name: 'VOICES', id: 'voices' },
    { name: 'TEAM', id: 'team' },
  ];

  return (
    <div className="relative min-h-screen text-white selection:bg-[#f97316] selection:text-black cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />
      <AIChat />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-8 py-6 mix-blend-difference">
        <div className="z-50">
          <img 
            src="https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770301701/Logo_Low_lhkq9c.png" 
            alt="THE CO-CREATIVE SOCIETY" 
            className="h-10 md:h-16 w-auto cursor-pointer"
          />
        </div>
        <div className="hidden lg:flex gap-4 xl:gap-8 text-[10px] xl:text-xs font-bold tracking-widest uppercase text-white">
          {navLinks.map((link) => (
            <button key={link.name} onClick={() => scrollToSection(link.id)} className="hover:text-[#fbbf24] transition-colors cursor-pointer bg-transparent border-none">
              {link.name}
            </button>
          ))}
        </div>
        <button className="lg:hidden text-white z-50 relative w-10 h-10 flex items-center justify-center bg-transparent border-none" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 z-30 bg-[#120907]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 md:hidden">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => scrollToSection(link.id)} className="text-3xl font-heading font-bold text-white hover:text-[#fbbf24] uppercase bg-transparent border-none">
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header className="relative h-[100svh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden px-4">
        <div className="z-10 text-center flex flex-col items-center w-full max-w-6xl pb-24 md:pb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }} className="text-sm md:text-lg font-mono text-white/70 tracking-[0.4em] uppercase mb-8">
            PULITZER CENTER'S IMPACT INITIATIVE
          </motion.div>
          
          <div className="relative w-full flex justify-center items-center">
            <GradientText text="CACAO FUTURES" as="h1" className="text-[10vw] md:text-[12vw] leading-[0.9] font-black tracking-tighter text-center" />
          </div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 1 }} className="text-3xl md:text-7xl font-bold tracking-tight max-w-5xl mx-auto text-white leading-[1.1] drop-shadow-[0_0_20px_rgba(251,191,36,0.5)] px-4 mt-12 md:mt-16">
            A YOUTH CO-CREATION FELLOWSHIP
          </motion.p>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.8 }} className="flex items-center gap-3 md:gap-6 text-xs md:text-base font-mono text-[#fbbf24] tracking-[0.2em] md:tracking-[0.3em] uppercase mt-12 md:mt-16 bg-black/40 px-8 py-3 rounded-full backdrop-blur-md border border-orange-500/20">
            <span>DAVAO CITY: JANUARY 23-25, 2026</span>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-0 left-0 w-full overflow-hidden whitespace-nowrap py-4 border-t border-white/5 z-20"
        >
          <motion.div 
            animate={{ x: ["0%", "-50%"] }} 
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <span className="text-sm md:text-2xl font-mono text-white/40 tracking-[0.4em] uppercase">
              {SCROLLING_TEXT} {SCROLLING_TEXT} {SCROLLING_TEXT}
            </span>
          </motion.div>
        </motion.div>
      </header>

      {/* MANIFESTO SECTION */}
      <section id="experience" className="relative z-10 py-16 md:py-32 min-h-screen border-t border-white/10 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="https://pulitzercenter.org/sites/default/files/styles/orig_optimized/public/2026-01/DSC05790.jpg.webp?itok=-FJ6oTUT" alt="Davao" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120907] via-[#120907]/80 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full py-20">
          <div className="max-w-5xl">
            <h2 className="text-5xl md:text-8xl font-heading font-bold mb-10 leading-tight">Our <br/> <GradientText text="MANIFESTO" className="text-6xl md:text-9xl" /></h2>
            <div className="max-w-4xl">
              <p className="text-xl md:text-3xl text-orange-50 mb-16 font-light leading-relaxed drop-shadow-2xl">
                Cacao Futures is more than a fellowship, it is a reclamation. We bring together Davao’s most visionary youth to co-create a future where sustainability and creativity nourish one another. Rooted in the land and shaped by collective imagination, the program reclaims the future of Davao cacao by strengthening farmers, honoring the entire value chain, and cultivating a generation ready to steward it forward.
              </p>
            </div>
            
            <div className="flex flex-col gap-12 mt-20 relative max-w-3xl pl-4 md:pl-0">
              <div className="absolute left-[2.45rem] md:left-10 top-10 bottom-10 w-[2px] bg-gradient-to-b from-[#fbbf24]/50 via-[#f97316]/30 to-transparent hidden md:block" />

              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="flex gap-8 items-start relative group">
                <div className="relative z-10 flex-shrink-0 w-16 md:w-20 h-16 md:h-20 rounded-2xl bg-black/40 border border-[#fbbf24]/30 backdrop-blur-md flex items-center justify-center text-[#fbbf24] group-hover:border-[#fbbf24] transition-all duration-500 shadow-lg">
                  <Globe className="w-8 md:w-10 h-8 md:h-10" />
                </div>
                <div className="pt-2 md:pt-4">
                  <h3 className="text-[#fbbf24] font-heading font-bold text-xl md:text-2xl mb-2 uppercase tracking-widest">CACAO IS CULTURE</h3>
                  <p className="text-white/60 text-base md:text-xl font-light leading-relaxed">Rooted in land, heritage, and community.</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex gap-8 items-start relative group">
                <div className="relative z-10 flex-shrink-0 w-16 md:w-20 h-16 md:h-20 rounded-2xl bg-black/40 border border-[#fbbf24]/30 backdrop-blur-md flex items-center justify-center text-[#fbbf24] group-hover:border-[#fbbf24] transition-all duration-500 shadow-lg">
                  <Users className="w-8 md:w-10 h-8 md:h-10" />
                </div>
                <div className="pt-2 md:pt-4">
                  <h3 className="text-[#fbbf24] font-heading font-bold text-xl md:text-2xl mb-2 uppercase tracking-widest">THE FUTURE IS CO-CREATED</h3>
                  <p className="text-white/60 text-base md:text-xl font-light leading-relaxed">Shaped by youth, farmers, and sustainable action.</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="flex gap-8 items-start relative group">
                <div className="relative z-10 flex-shrink-0 w-16 md:w-20 h-16 md:h-20 rounded-2xl bg-black/40 border border-[#fbbf24]/30 backdrop-blur-md flex items-center justify-center text-[#fbbf24] group-hover:border-[#fbbf24] transition-all duration-500 shadow-lg">
                  <Zap className="w-8 md:w-10 h-8 md:h-10" />
                </div>
                <div className="pt-2 md:pt-4">
                  <h3 className="text-[#fbbf24] font-heading font-bold text-xl md:text-2xl mb-2 uppercase tracking-widest">CREATIVITY FUELS CHANGE</h3>
                  <p className="text-white/60 text-base md:text-xl font-light leading-relaxed">Stories that move climate justice forward.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FELLOWS GALLERY */}
      <section id="fellows" className="relative z-10 py-20 md:py-32 px-4 md:px-6 bg-[#120907]/60 backdrop-blur-lg overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-[#fbbf24] font-heading font-bold uppercase tracking-tight text-4xl md:text-7xl text-center mb-16">FELLOWS 2026</h2>
          <div className="grid grid-cols-3 md:grid-cols-7 gap-1 md:gap-2">
            {GALLERY_FELLOWS.map((fellow, i) => (
              <motion.div key={fellow.id} whileHover={{ scale: 1.05 }} className="group relative aspect-square bg-[#2a1b15] overflow-hidden cursor-pointer" onClick={() => setSelectedFellow(fellow)}>
                <img src={fellow.image} alt={fellow.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 md:p-3 flex flex-col justify-end">
                  <p className="text-[9px] md:text-[11px] font-bold font-heading text-[#fbbf24] uppercase leading-tight mb-0.5">{fellow.name}</p>
                  <p className="text-[7px] md:text-[9px] font-bold font-mono text-white/70 uppercase leading-none tracking-widest">{fellow.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVITIES SECTION */}
      <section id="lineup" className="relative z-10 py-20 md:py-32">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6">
          <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase mb-12 px-4">Fellowship <br/> <span className="text-[#fbbf24]">Activities</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 bg-black/40">
            {FELLOWS_ACTIVITIES.map((activity) => (
              <ArtistCard key={activity.id} artist={activity} onClick={() => setSelectedArtist(activity)} />
            ))}
          </div>
        </div>
      </section>

      {/* FILM SECTION */}
      <section id="film-movement" className="relative z-10 py-24 md:py-48 bg-[#1a0f0a]/80 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-7xl font-heading font-bold uppercase mb-16">THE FILM THAT <br/> <span className="text-[#fbbf24]">SPARKED THE MOVEMENT</span></h2>
          <div className="relative aspect-video w-full max-w-[1400px] mx-auto rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.8)] bg-black group">
            <img src="https://i.ytimg.com/vi/aoXJ842fpYg/maxresdefault.jpg" alt="Film" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 flex items-center justify-center">
               <a href="https://youtu.be/aoXJ842fpYg" target="_blank" className="w-24 h-24 md:w-40 md:h-40 rounded-full bg-[#fbbf24]/90 flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_50px_rgba(251,191,36,0.6)]">
                  <Play className="w-12 h-12 md:w-20 md:h-20 fill-current ml-2" />
               </a>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-12 md:gap-24 mt-24 md:mt-32 opacity-80 grayscale brightness-200"
          >
            <a href="https://oneworldmedia.org.uk/latest/chocolates-melting-away/" target="_blank" rel="noopener noreferrer" className="cursor-pointer">
              <img src="https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770209851/OWM_Reverse_Logo_-_RGB_aambeg.png" alt="One World Media" className="h-24 md:h-48 w-auto max-w-[200px] md:max-w-[400px] object-contain hover:scale-110 transition-transform" />
            </a>
            <a href="https://www.ft.com/video/809b7446-a657-4082-babe-993f6f77c19b" target="_blank" rel="noopener noreferrer" className="cursor-pointer">
              <img src="https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770209792/FT_End_slate_psxffz.png" alt="Financial Times" className="h-24 md:h-48 w-auto max-w-[200px] md:max-w-[400px] object-contain hover:scale-110 transition-transform" />
            </a>
            <a href="https://pulitzercenter.org/projects/chocolates-melting-away" target="_blank" rel="noopener noreferrer" className="cursor-pointer">
              <img src="https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770209852/PC_logos-03_wqsjie.png" alt="Pulitzer Center" className="h-24 md:h-48 w-auto max-w-[200px] md:max-w-[400px] object-contain hover:scale-110 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* PRESS SECTION */}
      <section id="press" className="relative z-10 py-24 md:py-48 bg-[#1a0f0a] border-t border-white/5">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <h2 className="text-5xl md:text-8xl font-heading font-bold uppercase leading-none"><span className="text-[#fbbf24]">PR</span>ESS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRESS_DATA.map((item) => (
              <motion.a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -10 }}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/5 hover:border-amber-500/30 transition-all duration-500 shadow-xl"
              >
                <img src={item.image} alt={item.label} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end justify-center p-8">
                  <span className="text-[#fbbf24] font-heading font-bold text-sm tracking-[0.4em] uppercase">{item.label}</span>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {ADDITIONAL_PRESS_PHOTOS.map((item, idx) => (
              <motion.a
                key={`add-photo-${idx}`}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -10 }}
                className="group relative aspect-square rounded-3xl overflow-hidden border border-white/5 hover:border-amber-500/30 transition-all duration-500 shadow-xl"
              >
                <img src={item.image} alt={`Gallery view ${idx + 1}`} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY SECTION */}
      <section id="journey" className="relative z-10 py-24 md:py-48 bg-[#120907] border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-video w-full max-w-[1400px] mx-auto rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_120px_rgba(0,0,0,0.9)] bg-black group transition-all duration-700 hover:border-amber-500/30">
              <div className="w-full h-full">
                <iframe 
                  src="https://player.vimeo.com/video/1161118889?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" 
                  frameBorder="0" 
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  className="absolute top-0 left-0 w-full h-full"
                  title="CACAO FUTURES Short Film"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VOICES SECTION */}
      <section id="voices" className="py-24 md:py-48 bg-[#120907] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="mb-20 flex flex-col items-center text-center">
             <h3 className="text-[#fbbf24] font-heading font-bold uppercase tracking-[0.4em] text-2xl md:text-3xl lg:text-4xl">IN THEIR OWN WORDS</h3>
          </div>
          <div className="relative mb-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col md:flex-row items-center gap-12 lg:gap-20"
              >
                <div className="w-full md:w-2/5 flex justify-center md:justify-end">
                  <div className="relative">
                    <motion.div className="absolute -inset-6 rounded-full border border-amber-500/20" animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 4, repeat: Infinity }} />
                    <div className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-amber-500/50 shadow-[0_0_60px_rgba(251,191,36,0.2)]">
                      <img src={FELLOWS_TESTIMONIALS[testimonialIndex].image} alt={FELLOWS_TESTIMONIALS[testimonialIndex].name} className="w-full h-full object-cover scale-110" />
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-3/5 text-center md:text-left">
                  <blockquote className="relative">
                    <MessageSquareText className="absolute -top-12 -left-8 md:-left-12 w-20 h-20 text-amber-500/5 pointer-events-none" />
                    <p className="text-xl md:text-2xl lg:text-3xl font-serif italic text-white/90 leading-relaxed lg:leading-snug mb-10">"{FELLOWS_TESTIMONIALS[testimonialIndex].quote}"</p>
                    <footer className="flex flex-col items-center md:items-start">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="hidden md:block h-[2px] w-12 bg-amber-500" />
                        <span className="text-[#fbbf24] font-heading font-bold text-xl md:text-2xl uppercase tracking-widest">{FELLOWS_TESTIMONIALS[testimonialIndex].name}</span>
                      </div>
                      <span className="text-white/40 font-mono text-xs md:text-sm tracking-[0.3em] uppercase md:pl-16">{FELLOWS_TESTIMONIALS[testimonialIndex].role}</span>
                    </footer>
                  </blockquote>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center justify-center md:justify-start md:pl-[40%] gap-8 mt-20">
              <button onClick={() => setTestimonialIndex((prev) => (prev - 1 + FELLOWS_TESTIMONIALS.length) % FELLOWS_TESTIMONIALS.length)} className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-amber-500/10 transition-all text-white/50 hover:text-amber-500"><ChevronLeft className="w-6 h-6" /></button>
              <div className="flex gap-3">
                {FELLOWS_TESTIMONIALS.map((_, idx) => (
                  <button key={idx} onClick={() => setTestimonialIndex(idx)} className={`h-1.5 transition-all duration-500 rounded-full ${testimonialIndex === idx ? 'w-12 bg-amber-500' : 'w-3 bg-white/10'}`} />
                ))}
              </div>
              <button onClick={() => setTestimonialIndex((prev) => (prev + 1) % FELLOWS_TESTIMONIALS.length)} className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-amber-500/10 transition-all text-white/50 hover:text-amber-500"><ChevronRight className="w-6 h-6" /></button>
            </div>
          </div>

          <div className="mt-20 border-t border-white/5 pt-20">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start max-w-7xl mx-auto">
                <InstagramReel url="https://www.instagram.com/reel/DUIHgbQDuTq/" />
                <InstagramReel url="https://www.instagram.com/reel/DUKfkqVjpiE/" />
                <InstagramReel url="https://www.instagram.com/reel/DUNI6ugjjys/" />
             </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="relative z-10 py-24 md:py-32 bg-[#1a0f0a]/40 border-t border-white/5 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-3xl md:text-6xl font-heading font-bold uppercase mb-4 leading-tight">
              THE TEAM THAT MADE THIS <br/> <span className="text-amber-400">FELLOWSHIP POSSIBLE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
            {TEAM_DATA.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative aspect-square w-full rounded-2xl md:rounded-3xl overflow-hidden border border-white/5 bg-[#2a1b15] shadow-xl mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-sm md:text-base font-heading font-bold text-white mb-2 leading-tight uppercase tracking-tight group-hover:text-amber-400 transition-colors">
                  {member.name}
                </h3>
                <p className="text-[10px] md:text-xs font-mono text-white/50 uppercase tracking-[0.2em]">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORTED BY SECTION */}
      <section className="relative z-10 py-12 md:py-20 bg-[#120907] border-t border-white/5 flex justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center px-6 w-full max-w-7xl"
        >
          <p className="text-lg md:text-4xl font-medium tracking-widest text-white uppercase inline-block leading-tight whitespace-nowrap">
            This Fellowship is supported by <span className="text-[#fbbf24] font-black">PULITZER CENTER</span>'s Impact Initiative
          </p>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 py-16 bg-[#120907]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center">
            <img 
              src="https://res.cloudinary.com/ddnxhuwwu/image/upload/v1770301701/Logo_Low_lhkq9c.png" 
              alt="THE CO-CREATIVE SOCIETY" 
              className="h-14 md:h-24 w-auto"
            />
          </div>
          <div className="flex gap-10">
            <Facebook className="w-8 h-8 text-gray-400 hover:text-[#fbbf24] transition-colors cursor-pointer" />
            <Instagram className="w-8 h-8 text-gray-400 hover:text-[#fbbf24] transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>

      {/* Activity Project Landing Page Overlay */}
      <AnimatePresence>
        {selectedArtist && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-[#120907] overflow-y-auto text-orange-50">
            <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-black/60 backdrop-blur-xl border-b border-white/5">
              <button onClick={() => setSelectedArtist(null)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <X className="w-6 h-6 text-white" />
              </button>
              <div className="flex items-center gap-2">
                <button onClick={() => navigateArtist('prev')} className="p-2 hover:text-[#fbbf24] transition-colors"><ChevronLeft /></button>
                <button onClick={() => navigateArtist('next')} className="p-2 hover:text-[#fbbf24] transition-colors"><ChevronRight /></button>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[60vh] w-full overflow-hidden">
                <img src={selectedArtist.image} alt="Hero" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120907] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-20">
                  <div className="max-w-7xl mx-auto">
                    <span className="px-4 py-1.5 rounded-full bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest">{selectedArtist.day}</span>
                    <h1 className="text-5xl md:text-8xl font-heading font-bold text-white uppercase mt-4">{selectedArtist.name}</h1>
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-8 space-y-12">
                    <div>
                      <h2 className="text-amber-400 font-heading text-xl uppercase tracking-widest mb-6">INTRODUCTION</h2>
                      <p className="text-white/90 text-lg md:text-xl leading-relaxed font-light border-l-2 border-amber-400/50 pl-6 italic mb-10 whitespace-pre-line">
                        {selectedArtist.introduction || `Fellowship facilitator Breech Asher Harani, award-winning artist and filmmaker based in Davao De Oro, revealed that the fellowship was made possible when he produced a documentary film “Chocolates Melting Away,” a project produced in collaboration with One World Media, Financial Times and Pulitzer Center.`}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-4 space-y-10">
                    <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                      <div className="flex items-center gap-4 text-orange-400 mb-4">
                        <MapPin className="w-6 h-6" />
                        <span className="font-heading text-lg uppercase font-bold tracking-widest">Location</span>
                      </div>
                      <p className="text-white text-xl">{selectedArtist.location}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-12">
                    {/* Team Sections for Activity 5 (Creative Output Presentation) */}
                    {selectedArtist.id === '5' && selectedArtist.teams && (
                      <div className="space-y-48 mb-24">
                        {selectedArtist.teams.map((team, tIdx) => (
                          <div key={team.name} className="relative">
                            <div className="flex items-center gap-4 mb-10">
                              <div className="h-px flex-1 bg-white/10" />
                              <h3 className="text-3xl md:text-5xl font-heading font-bold text-[#fbbf24] uppercase tracking-tight">
                                {team.name}
                              </h3>
                              <div className="h-px flex-1 bg-white/10" />
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
                              {team.images.map((imgUrl, iIdx) => (
                                <motion.div 
                                  key={iIdx}
                                  whileHover={{ scale: 1.05, y: -10 }}
                                  className="aspect-square rounded-3xl overflow-hidden border border-white/5 bg-white/5 cursor-pointer shadow-xl group"
                                  onClick={() => setSelectedGalleryImage(imgUrl)}
                                >
                                  <img 
                                    src={imgUrl} 
                                    alt={`${team.name} ${iIdx + 1}`} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                                  />
                                </motion.div>
                              ))}
                            </div>

                            {/* Extra Team Content (Expanded Media + Text) */}
                            {(team.extraImage || team.extraVideo || team.extraLink || team.extraImages) && (
                              <motion.div 
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="mt-16 max-w-6xl mx-auto"
                              >
                                <div className="flex flex-col bg-white/5 p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl space-y-12">
                                  {/* Media Section: Support for Image, Video Embed, External Link, or Multiple Images */}
                                  {team.extraImages ? (
                                    <div className={`grid grid-cols-1 md:grid-cols-${team.extraImages.length > 3 ? 3 : team.extraImages.length} gap-6`}>
                                      {team.extraImages.map((imgUrl, eIdx) => {
                                        const videoLink = team.extraVideoLinks?.[eIdx];
                                        const isVideo = !!videoLink;
                                        
                                        return (
                                          <motion.div 
                                            key={eIdx}
                                            whileHover={{ scale: 1.02 }}
                                            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/20 cursor-pointer shadow-xl bg-black/20 group"
                                            onClick={() => isVideo ? (videoLink !== '#' ? window.open(videoLink, '_blank') : null) : setSelectedGalleryImage(imgUrl)}
                                          >
                                            <img src={imgUrl} alt={`${team.extraTitle || team.name} ${eIdx + 1}`} className="w-full h-full object-cover" />
                                            {isVideo && (
                                              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                                                <div className="w-16 h-16 rounded-full bg-[#fbbf24]/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                                  <Play className="w-8 h-8 fill-current ml-1" />
                                                </div>
                                              </div>
                                            )}
                                          </motion.div>
                                        );
                                      })}
                                    </div>
                                  ) : team.extraLink || team.extraVideo ? (
                                    <VideoHighlight 
                                      videoUrl={team.extraVideo} 
                                      linkUrl={team.extraLink}
                                      thumbnailUrl={team.extraThumbnail} 
                                      title={team.extraTitle} 
                                    />
                                  ) : team.extraImage ? (
                                    <motion.div 
                                      whileHover={{ scale: 1.005 }}
                                      className="w-full rounded-[2rem] overflow-hidden border border-white/20 cursor-pointer shadow-xl bg-black/20"
                                      onClick={() => setSelectedGalleryImage(team.extraImage!)}
                                    >
                                      <img src={team.extraImage} alt={team.extraTitle} className="w-full h-auto block" />
                                    </motion.div>
                                  ) : null}
                                  
                                  {/* Text Content below */}
                                  <div className="space-y-8">
                                    <div>
                                      <h4 className="text-[#fbbf24] font-heading font-bold text-xl md:text-2xl uppercase tracking-wider mb-2 leading-tight">
                                        {team.extraTitle}
                                      </h4>
                                      <div className="h-0.5 w-16 bg-amber-500/50" />
                                    </div>
                                    <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light whitespace-pre-line italic">
                                      {team.extraDescription}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedArtist.gallery && selectedArtist.gallery.length > 0 && selectedArtist.id !== '3' && selectedArtist.id !== '4' && selectedArtist.id !== '5' && (
                      <div className="mb-20">
                        <h2 className="text-amber-400 font-heading text-2xl md:text-3xl uppercase tracking-[0.3em] mb-10 text-center">
                          {selectedArtist.id === '1' ? 'SCREENING OF CHOCOLATES MELTING AWAY' : 'PHOTO GALLERY'}
                        </h2>
                        <div className={`grid grid-cols-1 ${selectedArtist.gallery.length > 3 ? 'md:grid-cols-4 lg:grid-cols-5' : 'md:grid-cols-3'} gap-6`}>
                          {selectedArtist.gallery.map((imgUrl, idx) => (
                            <motion.div 
                              key={idx} 
                              whileHover={{ scale: 1.02 }}
                              className="aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 group cursor-pointer shadow-2xl shadow-black/50" 
                              onClick={() => setSelectedGalleryImage(imgUrl)}
                            >
                              <img src={imgUrl} alt="Gallery" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="w-full mb-24 border-t border-white/10 pt-12">
                      <p className="text-white/95 text-2xl md:text-5xl leading-tight font-bold tracking-tight">
                        {selectedArtist.description}
                      </p>
                    </div>

                    {/* PHOTO GALLERY FOR ID 4 BELOW DESCRIPTION */}
                    {selectedArtist.id === '4' && selectedArtist.gallery && (
                      <div className="mb-24">
                        <h3 className="font-heading text-xl text-amber-400 uppercase tracking-widest mb-10">PHOTO GALLERY</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4 bg-white/5 rounded-3xl border border-white/5">
                          {selectedArtist.gallery.map((imgUrl, idx) => (
                            <motion.div 
                              key={idx}
                              whileHover={{ scale: 1.05 }}
                              className="aspect-square rounded-2xl overflow-hidden border border-white/10 cursor-pointer group"
                              onClick={() => setSelectedGalleryImage(imgUrl)}
                            >
                              <img src={imgUrl} alt={`Co-Creation ${idx+1}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* AWARD SECTIONS FOR ID 6 */}
                    {selectedArtist.id === '6' && selectedArtist.awards && (
                      <div className="space-y-32 mb-24">
                        {selectedArtist.awards.map((award, aIdx) => (
                          <motion.div 
                            key={aIdx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                          >
                            <div className="mb-8">
                              <h3 className="text-2xl md:text-4xl font-heading font-bold text-[#fbbf24] uppercase tracking-tight mb-3">
                                {award.title}
                              </h3>
                              <p className="text-white/70 text-lg md:text-xl font-light italic leading-relaxed max-w-4xl">
                                {award.description}
                              </p>
                            </div>
                            <div 
                              className="w-full aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-white/10 cursor-pointer shadow-2xl group"
                              onClick={() => setSelectedGalleryImage(award.image)}
                            >
                              <img 
                                src={award.image} 
                                alt={award.title} 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Wrapper to handle conditional rendering of grids */}
                  {(selectedArtist.id === '2' || selectedArtist.id === '3' || (selectedArtist.speakers && selectedArtist.speakers.length > 0)) && (
                    <div className="lg:col-span-12 pt-12 border-t border-white/10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-12">
                          {/* Interactive Workshop Teams Grid */}
                          {selectedArtist.id === '2' && (
                            <div className="mb-16 flex flex-col items-center">
                              <div className="max-w-5xl text-center">
                                <p className="text-white/80 text-lg md:text-xl font-light leading-relaxed mb-12 italic">
                                  The fellows are divided into 5 working teams, with group names inspired by varieties of cacao.
                                </p>
                                
                                <div className="space-y-8 max-w-4xl mx-auto">
                                  {/* Top row: 3 teams */}
                                  <div className="grid grid-cols-3 gap-6 md:gap-10">
                                    {WORKSHOP_TEAMS.slice(0, 3).map((team) => (
                                      <motion.div 
                                        key={team.name}
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        className="group relative aspect-square bg-[#2a1b15] border border-amber-500/20 rounded-[2rem] overflow-hidden cursor-pointer shadow-xl"
                                        onClick={() => setSelectedGalleryImage(team.image)}
                                      >
                                        <img src={team.image} alt={team.name} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                        <div className="absolute bottom-6 left-0 right-0 text-center px-4">
                                          <span className="text-amber-400 font-heading font-bold text-[10px] md:text-xs tracking-[0.2em] uppercase drop-shadow-md">
                                            {team.name}
                                          </span>
                                        </div>
                                      </motion.div>
                                    ))}
                                  </div>
                                  
                                  {/* Bottom row: 2 teams (centered) */}
                                  <div className="grid grid-cols-2 gap-6 md:gap-10 max-w-[66%] mx-auto">
                                    {WORKSHOP_TEAMS.slice(3).map((team) => (
                                      <motion.div 
                                        key={team.name}
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        className="group relative aspect-square bg-[#2a1b15] border border-amber-500/20 rounded-[2rem] overflow-hidden cursor-pointer shadow-xl"
                                        onClick={() => setSelectedGalleryImage(team.image)}
                                      >
                                        <img src={team.image} alt={team.name} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                        <div className="absolute bottom-6 left-0 right-0 text-center px-4">
                                          <span className="text-amber-400 font-heading font-bold text-[10px] md:text-xs tracking-[0.2em] uppercase drop-shadow-md">
                                            {team.name}
                                          </span>
                                        </div>
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* CACAO CULTURE IMMERSION Gallery layout (ID 3) */}
                          {selectedArtist.id === '3' && selectedArtist.gallery && (
                            <div className="mb-16">
                              <h3 className="font-heading text-xl text-amber-400 uppercase tracking-widest mb-10">PHOTO GALLERY</h3>
                              <div className="grid grid-cols-3 md:grid-cols-4 gap-4 p-4 bg-white/5 rounded-3xl border border-white/5">
                                {selectedArtist.gallery.slice(0, 12).map((imgUrl, idx) => (
                                  <motion.div 
                                    key={idx}
                                    whileHover={{ scale: 1.05, zIndex: 10 }}
                                    className="aspect-square rounded-2xl overflow-hidden border border-white/10 cursor-pointer group"
                                    onClick={() => setSelectedGalleryImage(imgUrl)}
                                  >
                                    <img src={imgUrl} alt={`Immersion ${idx+1}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          )}

                          {selectedArtist.speakers && selectedArtist.speakers.length > 0 && (
                            <div>
                              <h2 className="text-amber-400 font-heading text-xl uppercase tracking-widest mb-10">FORUM SPEAKERS</h2>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                {selectedArtist.speakers.map((speaker, idx) => (
                                  <motion.div key={idx} className="flex flex-col items-center text-center group">
                                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-amber-500/30 mb-6 shadow-[0_0_30px_rgba(251,191,36,0.1)] group-hover:border-amber-400 transition-all duration-500">
                                      <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover scale-[1.5] object-[center_35%]" />
                                    </div>
                                    <h3 className="text-white font-bold text-lg mb-1 uppercase tracking-wider">{speaker.name}</h3>
                                    <p className="text-amber-100/60 text-sm font-mono uppercase tracking-widest">{speaker.subtext}</p>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-8 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-12 space-y-24">
                    {selectedArtist.takeaways && selectedArtist.takeaways.length > 0 && (
                      <div className="pt-24 border-t border-white/10">
                        <h2 className="text-amber-400 font-heading text-xl uppercase tracking-widest mb-12">FORUM TAKEAWAYS</h2>
                        <div className="space-y-6 max-w-4xl">
                          {selectedArtist.takeaways.map((point, idx) => (
                            <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="flex gap-6 items-start group">
                              <div className="flex-shrink-0 w-px h-full min-h-[40px] bg-amber-400/20 group-hover:bg-amber-400 transition-colors duration-500" />
                              <p className="text-white/90 text-lg md:text-xl font-light leading-relaxed">{point}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-12 border-t border-white/10">
                      <div className="flex items-center gap-4 text-[#fbbf24] mb-10">
                        <Award className="w-8 h-8" />
                        <h3 className="text-2xl font-heading font-bold uppercase tracking-widest">Key Outcomes</h3>
                      </div>
                      
                      {selectedArtist.outcomePoints ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                          {selectedArtist.outcomePoints.map((item, idx) => (
                            <motion.div 
                              key={idx}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.1 }}
                              className="p-8 rounded-[2rem] bg-white/5 border border-white/5 group hover:bg-[#fbbf24]/5 hover:border-[#fbbf24]/30 transition-all duration-500"
                            >
                              <div className="h-px w-12 bg-[#fbbf24] mb-6 group-hover:w-full transition-all duration-700" />
                              <h4 className="text-[#fbbf24] font-heading font-bold text-lg mb-4 uppercase tracking-wider leading-tight">{item.title}</h4>
                              <p className="text-white/70 text-base leading-relaxed font-light">{item.desc}</p>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-white/90 text-lg bg-black/40 p-8 rounded-2xl border border-white/5 whitespace-pre-line max-w-4xl">{selectedArtist.outcome}</p>
                      )}

                      {selectedArtist.outcomeImage && (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          className="mt-12 w-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer"
                          onClick={() => setSelectedGalleryImage(selectedArtist.outcomeImage!)}
                        >
                          <img src={selectedArtist.outcomeImage} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000" alt="Outcomes" />
                        </motion.div>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-12 pt-24">
                    {selectedArtist.extendedGallery && selectedArtist.extendedGallery.length > 0 && (
                      <div>
                         <div className="flex items-center gap-3 text-amber-400 mb-10">
                           <Camera className="w-6 h-6" />
                           <h2 className="font-heading text-xl uppercase tracking-widest">PHOTO GALLERY</h2>
                         </div>
                         
                         <div className="bg-white/5 p-6 rounded-[3rem] border border-white/5">
                           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                             {selectedArtist.extendedGallery.map((imgUrl, idx) => (
                               <motion.div 
                                 key={idx} 
                                 whileHover={{ scale: 1.05 }}
                                 className="aspect-square rounded-2xl overflow-hidden cursor-pointer border border-white/5 group shadow-xl"
                                 onClick={() => setSelectedGalleryImage(imgUrl)}
                               >
                                 <img 
                                   src={imgUrl} 
                                   alt={`Gallery ${idx + 1}`} 
                                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                                 />
                               </motion.div>
                             ))}
                           </div>
                         </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-8 pb-20">
                <button onClick={() => setSelectedArtist(null)} className="w-full py-8 rounded-full bg-[#fbbf24] text-black font-heading font-bold text-2xl uppercase tracking-widest hover:bg-white transition-all flex items-center justify-between px-12">
                  <span>BACK TO HOME</span>
                  <ArrowRight className="w-8 h-8" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Image Lightbox */}
      <AnimatePresence>
        {selectedGalleryImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedGalleryImage(null)} className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-12 bg-[#120907]/95 backdrop-blur-2xl">
            <button onClick={() => setSelectedGalleryImage(null)} className="absolute top-6 right-6 z-50 p-4 rounded-full bg-black/50 text-white hover:bg-[#fbbf24] transition-all border border-white/10">
              <X className="w-8 h-8" />
            </button>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="relative max-w-6xl w-full max-h-[90vh] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
              <img src={selectedGalleryImage} className="w-full h-full object-contain" alt="Preview" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fellow Profile Popup */}
      <AnimatePresence>
        {selectedFellow && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedFellow(null)} className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#120907]/90 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-4xl bg-[#2a1b15] border border-amber-500/20 rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl">
              <button onClick={() => setSelectedFellow(null)} className="absolute top-6 right-6 z-30 p-3 rounded-full bg-black/50 text-white hover:bg-amber-400 transition-all">
                <X className="w-6 h-6" />
              </button>
              <div className="w-full md:w-1/2 aspect-square relative bg-black">
                <img src={selectedFellow.image} alt={selectedFellow.name} className="absolute inset-0 w-full h-full object-cover grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a1b15] via-transparent to-transparent md:bg-gradient-to-r" />
              </div>
              <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-amber-400 mb-4">
                  <User className="w-5 h-5" />
                  <span className="font-mono text-sm tracking-[0.3em] font-bold uppercase">FELLOW PROFILE</span>
                </div>
                <h3 className="text-4xl font-heading font-bold uppercase text-white mb-2">{selectedFellow.name}</h3>
                <p className="text-amber-500 font-mono tracking-widest uppercase mb-6">{selectedFellow.role}</p>
                <p className="text-white/80 text-xl italic font-serif leading-relaxed mb-10">"{selectedFellow.bio}"</p>
                <button onClick={() => setSelectedFellow(null)} className="py-4 bg-white/5 border border-white/10 rounded-full text-white font-heading font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
