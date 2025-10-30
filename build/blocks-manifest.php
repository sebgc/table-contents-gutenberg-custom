<?php
// This file is generated. Do not modify it manually.
return array(
	'table-contents-gutenberg-custom' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/table-contents-gutenberg-custom',
		'version' => '0.1.0',
		'title' => 'Table Contents Gutenberg Custom',
		'category' => 'widgets',
		'icon' => 'list-view',
		'description' => 'Creates an automatically generated or manually defined on-page Table of Contents block.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'table-contents-gutenberg-custom',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js',
		'attributes' => array(
			'selectedOption' => array(
				'type' => 'string',
				'default' => 'manual'
			),
			'contentLinks' => array(
				'type' => 'array',
				'default' => array(
					
				)
			),
			'newLink' => array(
				'type' => 'object',
				'default' => array(
					
				)
			)
		)
	)
);
