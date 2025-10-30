<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>
<div <?php echo get_block_wrapper_attributes(); ?>>
	<?php //esc_html_e( 'Table Contents Gutenberg Custom – hello from a dynamic block!', 'table-contents-gutenberg-custom' ); ?>
	<?php if(count($attributes['contentLinks']) > 0) { ?>
		<nav class="pt-3 jump-links" aria-label="<?php _e('On this page', 'table-contents-gutenberg-custom'); ?>">
			<strong><?php _e('Table of Contents:', 'table-contents-gutenberg-custom'); ?></strong>
			<ul>
				<?php foreach($attributes['contentLinks'] as $link) { ?>
					<li><a href="<?= $link['href']; ?>"><?= $link['content']; ?></a></li>
				<?php }; ?>
			</ul>
	<?php } ?>
	<?php //print_r($attributes); ?>
</div>
