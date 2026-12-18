<template>
  <div class="min-h-screen flex flex-col bg-canvas text-ink-primary has-mobile-bar">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <FloatingConsult />
    <MobileBottomBar />
    <WeComModal />
    <ToastNotice />
  </div>
</template>
