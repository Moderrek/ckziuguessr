<script setup>
import { computed } from "vue";

/**
 * DashedLine
 * Draws an absolutely-positioned dashed line between two normalized game coordinates.
 *
 * Props x1,y1,x2,y2 are in the game coordinate space (0..800, 0..600).
 * The component scales those to pixels using `mapWidth`/`mapHeight`.
 *
 * rotateUnit: controls the CSS rotate unit used in the transform. Accepts 'deg' or 'rad'.
 * - 'deg' (default): the component converts the computed angle to degrees and uses `rotate(XXdeg)`.
 * - 'rad': the component will use `rotate(XXrad)` directly with the raw Math.atan2 result.
 *
 * lineClass: Tailwind (or other) classes applied to the line div (default keeps previous style).
 * strokeWidth: pixel height of the rendered line.
 */
const props = defineProps({
    x1: {
        type: Number,
        required: true
    },
    y1: {
        type: Number,
        required: true
    },
    x2: {
        type: Number,
        required: true
    },
    y2: {
        type: Number,
        required: true
    },
    mapWidth: {
        type: Number,
        required: true
    },
    mapHeight: {
        type: Number,
        required: true
    },
    rotateUnit: {
        type: String,
        default: 'deg',
        validator: (v) => ['deg', 'rad'].includes(v)
    },
    lineClass: {
        type: String,
        default: 'border-dashed border-sky-500 border-2'
    },
    strokeWidth: {
        type: Number,
        default: 2
    }
});

const style = computed(() => {
    // Convert normalized coordinates to pixel values
    const x1 = props.x1 / 800 * props.mapWidth;
    const y1 = props.y1 / 600 * props.mapHeight;
    const x2 = props.x2 / 800 * props.mapWidth;
    const y2 = props.y2 / 600 * props.mapHeight;

    // Calculate length and angle
    const length = Math.hypot(x2 - x1, y2 - y1);
    const angleRad = Math.atan2(y2 - y1, x2 - x1);

    // Determine angle string based on rotateUnit prop
    const angleStr = props.rotateUnit === 'rad'
        ? `${angleRad}rad`
        : `${angleRad * (180 / Math.PI)}deg`;

    // Return CSS styles
    return {
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${length}px`,
        height: `${props.strokeWidth}px`,
        transform: `translate(${x1}px, ${y1}px) rotate(${angleStr})`,
        transformOrigin: 'left center',
    };
});
</script>

<template>
    <div :class="lineClass" :style="style"></div>
</template>
