<script lang="ts">
  let { for: htmlFor = "", class: className = "", ...props } = $props();
</script>

<label
  for={htmlFor}
  class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 {className}"
  {...props}
>
  <slot />
</label> 