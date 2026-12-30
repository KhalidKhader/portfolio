// All site content lives here. Source: Khalid's CV (late 2026) and the published IEEE Access record.

export const profile = {
  name: 'Khalid A. Khader',
  title: 'AI engineer and solution architect for healthcare',
  summary:
    'I build production AI systems for clients in the USA, Canada and Germany, with a focus on healthcare: Graph RAG, large language models and the software around them.',
  location: 'West Bank, Palestine',
  email: 'Khalidalkhader@gmail.com',
  phone: '+970 568 807 701',
  linkedin: 'https://www.linkedin.com/in/khalid-khader-3a8b43121/',
  github: 'https://github.com/KhalidKhader',
  calendly: 'https://calendly.com/khalidalkhader',
  updated: 'December 2026',
};

export const now = [
  { role: 'AI Developer, core R&D team', org: 'Medido Health, USA', since: 'since July 2025' },
  { role: 'University Instructor, part-time', org: 'Arab American University', since: 'since October 2026' },
];

export const experience = [
  {
    when: 'Oct 2026 – Present', role: 'University Instructor (part-time)',
    tags: ['Teaching'], org: 'Arab American University', place: 'Ramallah, West Bank',
    points: ['Teach courses in the Computer Science, Computer Systems Engineering and Artificial Intelligence departments.'],
  },
  {
    when: 'Jul 2025 – Present', role: 'AI Developer',
    tags: ['Engineering'], org: 'Medido Health (MedPlus Solutions)', place: 'USA',
    points: [
      'Work in the core R&D team as an AI developer.',
      'Build AI systems for healthcare using large language models and retrieval.',
      'Develop backend services and web interfaces and deploy them to the cloud, following HIPAA and PIPEDA requirements.',
    ],
  },
  {
    when: 'May 2025 – Dec 2026', role: 'AI and Software Leader (contract)',
    tags: ['Engineering', 'Leadership'], org: 'TEIA AI Solutions', place: 'Germany',
    points: [
      'Led the design and build of a multi-model AI SaaS platform with file ingestion, RAG workflows, usage tracking and billing.',
      'Built chat across Gemini, GPT, Qwen, DeepSeek and Claude models, with S3 file management and Milvus embeddings.',
      'Worked as architect, developer, team lead and DevOps engineer.',
    ],
  },
  {
    when: 'Mar 2025 – Oct 2025', role: 'AI and Software Engineering Consultant (contract)',
    tags: ['Engineering'], org: 'BitLab / Instclinic', place: 'Canada, remote',
    points: [
      'Integrated Graph RAG, Azure AI Speech and fine-tuned Whisper v3 for real-time clinical speech-to-text and text-to-speech.',
      'Built SNOMED CT (Canada) terminology mapping pipelines and led solution architecture for Azure AI services.',
    ],
  },
  {
    when: 'Dec 2024 – Apr 2025', role: 'AI Team Leader (contract)',
    tags: ['Leadership'], org: 'MENA DEVS', place: 'Jordan',
    points: [
      'Led a team of 25 AI engineers on LLM training and integration for enterprise clients across the MENA region.',
      'Mentored junior developers through one-on-one coaching.',
    ],
  },
  {
    when: 'Nov 2022 – Dec 2024', role: 'Data Scientist and Machine Learning Engineer',
    tags: ['Engineering', 'Teaching'], org: 'AXSOS AG / AXSOS Academy', place: 'Germany',
    points: [
      'Built medical imaging classifiers and deployed them as web apps.',
      'Developed data science and AI curricula with AXSOS Academy, in partnership with Coding Dojo and Colorado University.',
      'Acted as project manager for AI services; earlier, full-stack teaching assistant and developer.',
    ],
  },
  {
    when: 'Jun 2022 – Sep 2022', role: 'Front-End Development Intern',
    tags: ['Engineering'], org: 'EXALT Technologies', place: 'Ramallah',
    points: ['React, JavaScript, Firebase, REST APIs and Git.'],
  },
  {
    when: 'Sep 2021 – Jun 2022', role: 'Developer, Smart Advising System',
    tags: ['Engineering'], org: 'Arab American University', place: 'West Bank',
    points: ['Built an Oracle APEX system showing students their course plans and course descriptions.'],
  },
];

export const paper = {
  title: 'Adapting Large Language Models for Arabic: Comparative Evaluation, Fine-Tuning, and Ethical Deployment',
  authors: 'Khalid A. Khader, Mohammed S. Hussein and Abdallatif S. Abu-Issa',
  venue: 'IEEE Access, volume 13, pages 182621–182632, 2025',
  doi: '10.1109/ACCESS.2025.3623796',
  url: 'https://ieeexplore.ieee.org/document/11208575',
  summary:
    'A practical framework for Arabic-focused LLMs that combines parameter-efficient fine-tuning (LoRA), retrieval-augmented generation and cloud or on-premises deployment, evaluating TinyLlama-1.1B, Qwen2.5-7B and DeepSeek-Qwen-14B on Arabic medical question answering and generation.',
  bibtex: `@article{khader2025arabic,
  author  = {Khader, Khalid A. and Hussein, Mohammed S. and Abu-Issa, Abdallatif S.},
  title   = {Adapting Large Language Models for Arabic: Comparative Evaluation, Fine-Tuning, and Ethical Deployment},
  journal = {IEEE Access},
  volume  = {13},
  pages   = {182621--182632},
  year    = {2025},
  doi     = {10.1109/ACCESS.2025.3623796}
}`,
};

export const projects = [
  {
    name: 'Medical imaging classifiers',
    text: 'Brain tumor detection (98% recall and accuracy), Alzheimer’s X-ray classification (94%) and COVID-19 X-ray classification (89%), built with OpenCV and TensorFlow and served with Flask.',
    links: [
      ['Code', 'https://github.com/KhalidKhader/BrainTumorsDetection'],
      ['Post', 'https://www.linkedin.com/posts/khalid-khader-3a8b43121_after-a-long-and-tiring-day-i-achieved-great-activity-7069022676014538752-a1om'],
    ],
  },
  {
    name: 'Security machine learning',
    text: 'IoT attack detection (99% recall), cyberattack classification (93% accuracy), Windows and Android malware detection (78–98% accuracy) and a PIN side-channel attack study (85%).',
  },
  {
    name: 'GPU inference for small LLMs',
    text: 'Inference optimization with NVIDIA TensorRT.',
  },
  {
    name: 'Salary prediction for an HR client',
    text: 'A machine learning model that predicts employee salary from text data, with a dashboard. Delivered remotely to a client in Saudi Arabia.',
  },
  {
    name: 'Smart Advising System',
    text: 'Course plans and course descriptions for Arab American University students, built on Oracle APEX.',
    links: [['Post', 'https://www.linkedin.com/posts/khalid-khader-3a8b43121_finally-this-is-smart-advising-system-activity-6953444289213304833-BJs6']],
  },
  {
    name: 'Birzeit University Legal Clinic',
    text: 'Consulting on the Legal Clinic system and AI and security advice for law startups in the Lex-Tech incubator.',
    links: [['Post', 'https://www.linkedin.com/posts/khalid-khader-3a8b43121_during-the-participation-as-a-visitor-to-activity-7066733698838147072-0VbM']],
  },
];

export const community = {
  Teaching: [
    ['Oct 2026 – Present', 'University instructor (part-time), Arab American University: Computer Science, Computer Systems Engineering and AI courses.'],
    ['Nov 2022 – Dec 2024', 'Data science and AI curricula at AXSOS Academy, in partnership with Coding Dojo and Colorado University.'],
    ['Nov 2022 – May 2024', 'Full-stack teaching assistant, AXSOS Academy: MERN, Python and Java Spring Boot.'],
  ],
  Mentoring: [
    ['Sep 2023 – Sep 2026', 'Professional mentor, TAP (Netherlands). AI sessions and mentoring.'],
    ['Dec 2024 – Apr 2025', 'One-on-one coaching for junior developers at MENA DEVS.'],
  ],
  Consulting: [
    ['Mar 2023 – Oct 2026', 'Volunteer AI and software consultant, Birzeit University.'],
    ['Aug 2024 – Dec 2024', 'Consultant to Hebrew University and Al-Quds University on processing DNA data for cancer prediction research.'],
    ['Feb 2024 – May 2024', 'AI consultant to Saudi clients, building tools with Python and Knime.'],
  ],
};

export const skills = [
  ['AI and generative AI', 'Graph RAG, RAG, LLM fine-tuning, prompt engineering, vision-language models, document intelligence, multimodal AI, hallucination mitigation, speech-to-text and text-to-speech (Whisper, Azure AI Speech), computer vision, NLP, deep learning'],
  ['Platforms and frameworks', 'Azure AI, Vertex AI, AWS Bedrock, OpenAI, Gemini, DeepSeek, LangChain, LangFuse, Hugging Face, PyTorch, TensorFlow, Keras, OpenCV, YOLO, LiveKit, NVIDIA TensorRT'],
  ['Healthcare data', 'ICD-10, RxNorm, SNOMED CT, LOINC, UMLS, HIPAA and PIPEDA compliance'],
  ['Data and databases', 'Neo4j, FalkorDB, Qdrant, Milvus, PostgreSQL, MySQL, MongoDB, Oracle SQL, SQLite, Firebase, AWS OpenSearch, PySpark, Databricks, Apache Airflow, n8n, pandas, NumPy, scikit-learn'],
  ['Software engineering', 'Python, Java, JavaScript, SQL, Cypher, PL/SQL, FastAPI, Flask, Django, Spring Boot, NestJS, React, microservices, REST APIs'],
  ['Cloud and DevOps', 'AWS (EC2, S3), Azure, GCP, Docker, Redis, Linux, Git, GitHub, Bitbucket Pipelines, CI/CD'],
  ['BI and project tools', 'Power BI, Tableau, Streamlit, Plotly, Knime, JIRA, ClickUp, Trello'],
];

export const education = [
  ['Nov 2022 – Jul 2025', 'MSc in Computer Engineering (AI focus)', 'Birzeit University. Machine learning, deep learning and computer vision. Seminar path: adapting large language models for Arabic, published in IEEE Access (2025).'],
  ['Sep 2018 – Sep 2022', 'BSc in Computer Systems Engineering', 'Arab American University. Completed in four years instead of five, grade Very Good.'],
];

export const certifications = [
  ['Microsoft Azure AI Engineer', '2024'],
  ['Data Engineering Track (Python), DataCamp', '2024'],
  ['Generative AI, Computer Vision and Deep Learning courses, OpenCV University', '2024–2025'],
  ['AI Engineer Core Track and Agentic Track, Udemy (Ed Donner)', '2025'],
  ['AI agents, DevOps, Vertex AI and graph database courses, Pluralsight', '2025–2026'],
  ['MERN, Python (Django, Flask) and Java Spring Boot, Coding Dojo', ''],
];
