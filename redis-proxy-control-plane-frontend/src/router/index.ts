import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', name: 'dashboard', component: () => import('../views/DashboardView.vue'), meta: { title: '总览' } },
  { path: '/config', name: 'config', component: () => import('../views/ConfigCenterView.vue'), meta: { title: '配置中心' } },
  { path: '/routing', name: 'routing', component: () => import('../views/RoutingView.vue'), meta: { title: '路由与实例收敛' } },
  { path: '/cluster-switch', name: 'cluster-switch', component: () => import('../views/ClusterSwitchView.vue'), meta: { title: '整集群切换' } },
  { path: '/proxies', name: 'proxies', component: () => import('../views/ProxyConvergenceView.vue'), meta: { title: 'Proxy 实例与收敛' } },
  { path: '/governance', name: 'governance', component: () => import('../views/GovernanceView.vue'), meta: { title: '治理能力' } },
  { path: '/observability', name: 'observability', component: () => import('../views/ObservabilityView.vue'), meta: { title: '观测分析' } }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});
