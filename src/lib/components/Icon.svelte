<script lang="ts">
  import { icons } from './icons.js';

  let { name, size = 24, class: className = '' } = $props();
  
  // Simple string lookup with fallback
  function getIcon(iconName: keyof typeof icons) {
    return icons[iconName] || '';
  }
  
  $effect(() => {
    // Just to track the name prop
    name;
  });
</script>

<span class={className} style="display: inline-flex; width: {size}px; height: {size}px;">
  {@html getIcon(name)}
</span> 