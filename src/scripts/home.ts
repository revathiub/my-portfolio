import $ from 'jquery';
import { hydrateSavedFields, hydrateSavedProfilePhoto } from './common';

interface ExplorationItem {
  id: string;
  index: string;
  title: string;
  focus: string;
  summary: string;
  tools: string;
  application: string;
}

interface ProjectDetail {
  id: string;
  title: string;
  context: string;
  image: string;
  overview: string;
  highlights: string[];
  stack: string;
  repoUrl?: string;
}

const EXPLORATION_DATA: Record<string, ExplorationItem> = {
  python: {
    id: 'python',
    index: '01',
    title: 'Python Programming',
    focus: 'Core Problem Solving & Automation',
    summary:
      'Writing clean, readable Python scripts for algorithmic problem solving, data processing pipelines, and rapid backend prototyping.',
    tools: 'Python · Data Structures · Modular Scripting',
    application: 'Applied across AI coursework, transcription pipelines, and hackathon prototypes.',
  },
  ai: {
    id: 'ai',
    index: '02',
    title: 'Artificial Intelligence',
    focus: 'Applied Intelligence & Generative Workflows',
    summary:
      'Studying foundational AI concepts, prompt engineering, speech-to-text intelligence, and responsible integration of generative models into student and community tools.',
    tools: 'IBM SkillsBuild · SkillUp Generative AI · Applied AI Concepts',
    application: 'Explored in the AI-Based Lecture Transcription and Study Tracker mini project.',
  },
  ml: {
    id: 'ml',
    index: '03',
    title: 'Machine Learning',
    focus: 'Pattern Recognition & Predictive Modeling',
    summary:
      'Building intuition around supervised learning, feature representation, and model evaluation to support agricultural and educational decision-making systems.',
    tools: 'Python · Statistical Thinking · Model Evaluation',
    application: 'Informing crop insight and smart advisory concepts in Annadata.',
  },
  web: {
    id: 'web',
    index: '04',
    title: 'Web Development',
    focus: 'Structured Interfaces & Client-Side Engineering',
    summary:
      'Crafting responsive, accessible web interfaces with semantic HTML5, modern CSS3 layouts, JavaScript, and jQuery for interactive developer and user tools.',
    tools: 'HTML5 · CSS3 · JavaScript · jQuery · REST APIs',
    application: 'Demonstrated in the Web-Based REST API Client and Collection Runner.',
  },
  sql: {
    id: 'sql',
    index: '05',
    title: 'SQL and Database Management',
    focus: 'Relational Modeling & Query Precision',
    summary:
      'Designing normalized schemas, writing structured joins and aggregations, and managing persistent academic and application records reliably.',
    tools: 'SQL · Relational Schema Design · Query Optimization',
    application: 'Backing structured storage for study tracking and user records.',
  },
};

const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  annadata: {
    id: 'annadata',
    title: 'Annadata – Smart Farming Application',
    context: 'Vishwakarma Hackathon · Smart Agriculture',
    image: './src/assets/images/project_annadata_farming_1796296156753.jpg',
    overview:
      'Designed during the Vishwakarma Hackathon to support farmers with accessible, structured agricultural guidance. The concept focuses on simplifying crop planning, seasonal awareness, and actionable farm advisory into an approachable digital experience.',
    highlights: [
      'Framed problem statements around real regional agricultural workflows and accessibility.',
      'Structured clear information architecture for crop recommendations and resource planning.',
      'Collaborated in a time-boxed hackathon sprint from ideation to functional prototype presentation.',
    ],
    stack: 'HTML5 · CSS3 · JavaScript · Python Concepts',
  },
  restclient: {
    id: 'restclient',
    title: 'Web-Based REST API Client and Collection Runner',
    context: 'Avishkar Hackathon · Developer Tooling',
    image: './src/assets/images/project_rest_api_client_1796296156390.jpg',
    overview:
      'Built for the Avishkar Hackathon, this browser-native developer utility lets engineers compose HTTP requests, inspect structured responses, and execute organized request collections cleanly without heavy desktop overhead.',
    highlights: [
      'Implemented interactive request builder supporting HTTP methods, headers, and payloads.',
      'Designed sequential collection execution to test and verify multi-endpoint workflows.',
      'Focused on crisp response readability, status clarity, and responsive layout across viewports.',
    ],
    stack: 'HTML5 · CSS3 · JavaScript · REST Architecture',
    repoUrl: 'https://github.com/revathiub/RelayAPI-Integrated',
  },
  lectureai: {
    id: 'lectureai',
    title: 'AI-Based Lecture Transcription and Study Tracker',
    context: 'Academic Mini Project · EdTech & AI',
    image: './src/assets/images/project_lecture_ai_study_1796296157520.jpg',
    overview:
      'An academic mini project created to help students capture spoken lecture content as structured text notes while tracking revision progress across subjects and study sessions.',
    highlights: [
      'Combined speech transcription concepts with organized topic-by-topic study note storage.',
      'Built a clean study progress tracker to monitor completed lectures and review milestones.',
      'Designed around everyday student study habits to reduce manual note-taking friction.',
    ],
    stack: 'Python · AI Transcription Concepts · Web Interface · SQL',
  },
};

function initExplorationTabs(): void {
  const $buttons = $('.explore-tab-btn');
  const $panel = $('#explore-detail-panel');
  if ($buttons.length === 0 || $panel.length === 0) return;

  const renderDetail = (key: string) => {
    const item = EXPLORATION_DATA[key];
    if (!item) return;
    $buttons.removeClass('is-active').attr('aria-selected', 'false');
    $buttons.filter(`[data-explore-key="${key}"]`).addClass('is-active').attr('aria-selected', 'true');

    $panel.stop(true, true).fadeOut(110, () => {
      $('#explore-detail-index').text(`${item.index} / Focus Area`);
      $('#explore-detail-title').text(item.title);
      $('#explore-detail-focus').text(item.focus);
      $('#explore-detail-summary').text(item.summary);
      $('#explore-detail-tools').text(item.tools);
      $('#explore-detail-app').text(item.application);
      $panel.fadeIn(160);
    });
  };

  $buttons.on('click', function () {
    const key = $(this).attr('data-explore-key');
    if (key) renderDetail(key);
  });
}

function initProjectModal(): void {
  const $backdrop = $('#project-modal-backdrop');
  if ($backdrop.length === 0) return;

  const openModal = (projectId: string) => {
    const data = PROJECT_DETAILS[projectId];
    if (!data) return;

    $('#modal-project-context').text(data.context);
    $('#modal-project-title').text(data.title);
    $('#modal-project-img').attr('src', data.image).attr('alt', data.title);
    $('#modal-project-overview').text(data.overview);
    $('#modal-project-stack').text(data.stack);

    const $list = $('#modal-project-highlights').empty();
    data.highlights.forEach((point) => {
      $list.append(`<li class="py-1.5 border-b border-black/10 dark:border-white/15 last:border-b-0">${point}</li>`);
    });

    $backdrop.addClass('is-open').attr('aria-hidden', 'false');
    $('body').css('overflow', 'hidden');
    $('#modal-close-btn').trigger('focus');
  };

  const closeModal = () => {
    $backdrop.removeClass('is-open').attr('aria-hidden', 'true');
    $('body').css('overflow', '');
  };

  $('.open-project-modal').on('click', function () {
    const id = $(this).attr('data-project-id');
    if (id) openModal(id);
  });

  $('#modal-close-btn').on('click', closeModal);
  $backdrop.on('click', (e) => {
    if (e.target === $backdrop[0]) {
      closeModal();
    }
  });

  $(document).on('keydown', (e) => {
    if (e.key === 'Escape' && $backdrop.hasClass('is-open')) {
      closeModal();
    }
  });
}

$(() => {
  hydrateSavedProfilePhoto();
  hydrateSavedFields('home');
  initExplorationTabs();
  initProjectModal();
});
