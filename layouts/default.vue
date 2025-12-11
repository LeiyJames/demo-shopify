<template>
  <div class="flex flex-col min-h-screen font-sans text-gray-900 bg-gray-50">
    <AppHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <AppFooter />
    <ToastNotification 
      message="This project uses hardcoded data. There is no active database connection." 
      :duration="10000"
    />
  </div>
</template>
