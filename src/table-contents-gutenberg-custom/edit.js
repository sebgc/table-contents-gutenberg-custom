/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';


import { ToggleControl, Button, TextControl, Flex, FlexItem } from '@wordpress/components';
import { useState } from '@wordpress/element';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const [ value, setValue ] = useState( false );
	const [ label, setLabel ] = useState('Manual');

	const [ errorMessage, setErrorMessage ] = useState("");

	const toggleType = () => {
		setValue( ( state ) => ! state );
		setLabel( ( prevLabel ) => prevLabel === 'Manual' ? 'Automatic' : 'Manual' );
	};

	const hrefIdRegex = /^#[A-Za-z0-9-_]+/;


	const handleAddLink = () => {
		console.log('handleAddLink')
		// 1. run validation of inputs
		// 2. set link object with setNewLink
		if(!hrefIdRegex.test(attributes.newLink.href)) {
			alert("INVALID HREF YAAAY")
			return;
		}

		const contentLinks = attributes.contentLinks.slice();
		contentLinks.push(attributes.newLink);

		setAttributes({contentLinks})
		setAttributes({newLink: {content: "", href: ""}})
		console.log(attributes)


	};

	const updateLinkContent = (event) => {
		setAttributes({newLink: {...attributes.newLink, content: event}})
	}

	const updateLinkHref = (event) => {

		setAttributes({newLink: {...attributes.newLink, href: event}})
	}

	const handleRemoveLink = ( index ) => {
		const contentLinks = attributes.contentLinks.slice();
		contentLinks.splice( index, 1 );
		setAttributes( { contentLinks } );
	};

	const handleHrefBlur = (event) => {
		const isValidHref = hrefIdRegex.test(event.target.value);
		if(isValidHref) {
			setErrorMessage("");
		} else {
			setErrorMessage("Enter a valid section/element ID, e.g. #this_is_the_header");
		}
	}





	let linkDisplay;

	// loop through props contentLinks if populated and create view component for each
	if( attributes.contentLinks.length ) {
		linkDisplay = attributes.contentLinks.map( (contentLink, index) => {
			return <li>
				<a key={ index } href={ contentLink.href }>{ contentLink.content }</a> (href: { contentLink.href })
				<Button
					variant="secondary"
					icon="no-alt"
					label="Delete link"
					__next40pxDefaultSize
					onClick={ () => handleRemoveLink( index ) }
				/>
			</li>;
		})
	}


	return (
		<div  { ...useBlockProps() }>
			<b>ATTRIBUTES:</b> {JSON.stringify(attributes)}<br />
			<ToggleControl
				__nextHasNoMarginBottom
				label={label}
				disabled
				checked={ value }
				onChange={toggleType}
			/>
			<h3>Add a Table of Contents Link</h3>
			<Flex justify="stretch" align="center">
				<FlexItem>
					<TextControl
						label="Link Content/Heading"
						placeholder="Heading/Link Content"
						__nextHasNoMarginBottom={true}
						__next40pxDefaultSize
						value={attributes.newLink.content}
						onChange={updateLinkContent}
					/>
				</FlexItem>
				<FlexItem>
					<TextControl
						label="Target Section ID"
						placeholder="#heading_id"
						__nextHasNoMarginBottom={true}
						__next40pxDefaultSize
						value={attributes.newLink.href}
						onChange={updateLinkHref}
						onBlur={handleHrefBlur}
						help={errorMessage}
					/>
				</FlexItem>
				<FlexItem>
					<Button
						disabled={!attributes.newLink.content || !attributes.newLink.href || !hrefIdRegex.test(attributes.newLink.href)}
						icon="plus-alt2"
						variant="primary"
						onClick={ handleAddLink }>{ __( 'Add Link' ) }
					</Button>
				</FlexItem>
			</Flex>
			{linkDisplay &&
				<>
					<h4>Link URLs</h4>
					<ul>
					{ linkDisplay }
					</ul>
				</>
			}
		</div>


	);
}
