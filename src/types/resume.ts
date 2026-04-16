export interface PersonalInfo {
  name: string;
  gender: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  major: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
}

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: "张三",
    gender: "男",
    title: "前端开发工程师",
    email: "zhangsan@example.com",
    phone: "13800138000",
    address: "北京市朝阳区",
    summary: "拥有3年前端开发经验，熟练掌握React、Vue等主流框架。对前端工程化、性能优化有深入了解。责任心强，具备良好的团队合作精神和沟通能力。",
  },
  experiences: [
    {
      id: "1",
      company: "某某星球网络科技有限公司",
      position: "高级前端工程师",
      startDate: "2022-06",
      endDate: "至今",
      description: "1. 负责核心业务线的前后端分离和微前端架构重构，页面加载速度提升40%。\n2. 带领3人小队完成公司自研UI组件库的搭建和内部推广，提高团队开发效率。\n3. 主导性能优化攻坚战，将首屏渲染时间从3s降低到1.2s以内。",
    },
    {
      id: "2",
      company: "某某未来科技有限公司",
      position: "前端开发工程师",
      startDate: "2020-07",
      endDate: "2022-05",
      description: "1. 参与开发公司核心SaaS平台后台管理系统，使用React和Ant Design。\n2. 封装了通用表单组件和数据图表展示组件，有效减少了重复代码。\n3. 与后端紧密配合，梳理并规范化API接口，整理出API对接文档。",
    }
  ],
  educations: [
    {
      id: "1",
      school: "某某重点大学",
      major: "计算机科学与技术",
      startDate: "2016-09",
      endDate: "2020-06",
    }
  ],
  skills: [
    { id: "1", name: "React / Vue" },
    { id: "2", name: "TypeScript / JavaScript" },
    { id: "3", name: "Node.js / Webpack / Vite" },
    { id: "4", name: "CSS / Sass / TailwindCSS" }
  ],
};
