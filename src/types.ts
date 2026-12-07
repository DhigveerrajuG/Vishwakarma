export interface ProjectSpec {
    key: string;
    value: string;
}

export interface ProjectCodeSnippet {
    language: string;
    filename: string;
    code: string;
}

export interface ProjectDetail {
    title: string;
    subtitle: string;
    badge: string;
    summary: string;
    architecture: string[];
    tech: string[];
    github: string;
    codeSnippet?: ProjectCodeSnippet;
    schematics?: {
        label: string;
        specs: ProjectSpec[];
    };
}

export type ProjectMap = Record<string, ProjectDetail>;
