/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    {
      type: 'category',
      label: '프로젝트',
      link: {
        type: 'doc',
        id: 'projects/intro',
      },
      items: [
        'projects/rs-cd-thesis/overview',
        'projects/survivor-rl-qa/overview',
        'projects/vfx-pipeline/overview',
        'projects/nasa-space-apps/overview',
        'projects/personal-projects/overview',
      ],
    },
    {
      type: 'category',
      label: '코딩테스트',
      link: {
        type: 'doc',
        id: 'coding-test/intro',
      },
      items: [
        'coding-test/dp/overview',
        'coding-test/bfs-dfs/overview',
        'coding-test/graph/overview',
        'coding-test/greedy/overview',
        'coding-test/binary-search/overview',
        'coding-test/mistake-notes/overview',
      ],
    },
    {
      type: 'category',
      label: '학습노트',
      link: {
        type: 'doc',
        id: 'learning-notes/intro',
      },
      items: [
        'learning-notes/python/overview',
        'learning-notes/nodejs/overview',
        'learning-notes/computer-vision/overview',
        'learning-notes/git-linux/overview',
        'learning-notes/docker/overview',
        'learning-notes/paper-review/overview',
        'learning-notes/troubleshooting/overview',
      ],
    },
    {
      type: 'category',
      label: '블로그관리',
      link: {
        type: 'doc',
        id: 'blog-management/intro',
      },
      items: [
        'blog-management/docusaurus/add-docs-guide',
        'blog-management/docusaurus/docusaurus-commands'
        // 'blog-management/docusaurus/overview',
      ],
    },
  ],
};

module.exports = sidebars;
