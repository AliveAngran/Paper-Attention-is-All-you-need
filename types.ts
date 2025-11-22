export enum Language {
  EN = 'EN',
  CN = 'CN'
}

export interface ContentSection {
  title: string;
  subtitle: string;
  description: string;
  details?: string[]; // Bullet points for deeper explanation
  teacherNote?: string; // The "Why" for students
  keyTakeaway?: string; // TL;DR for the student
}

export interface ArchitecturePart {
  title: string;
  subtitle: string;
  description: string;
  analogy: string;
  technical: string;
}

export interface Translation {
  nav: {
    home: string;
    problem: string;
    architecture: string;
    attention: string;
    multiHead: string; // New
    qkv: string;
    position: string;
    complexity: string; // New
    training: string;
    results: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  sections: {
    problem: ContentSection;
    architecture: ContentSection;
    attention: ContentSection;
    multiHead: ContentSection; // New
    qkv: ContentSection;
    position: ContentSection;
    complexity: ContentSection; // New
    training: ContentSection;
    results: ContentSection;
  };
  architectureViz: {
    encoder: ArchitecturePart;
    decoder: ArchitecturePart;
    inputs: ArchitecturePart;
    embeddings: ArchitecturePart;
    mha: ArchitecturePart;
    maskedMha: ArchitecturePart;
    crossAttn: ArchitecturePart;
    ffn: ArchitecturePart;
    addNorm: ArchitecturePart;
    linear: ArchitecturePart;
  };
  interactive: {
    rnnLabel: string;
    transformerLabel: string;
    play: string;
    reset: string;
    hoverInstruction: string;
    clickInstruction: string;
    qkv: {
      query: string;
      key: string;
      value: string;
      dotProduct: string;
      softmax: string;
      output: string;
      analogy: string;
    };
    multiHead: {
      head1: string;
      head2: string;
      head3: string;
      concat: string;
      projection: string;
    }
  };
}