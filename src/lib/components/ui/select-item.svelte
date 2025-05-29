<script lang="ts">
  let { value = "", class: className = "", ...props } = $props();
</script>

<option {value} class={className} {...props}>
  <slot />
</option> 