import { useState, type ChangeEvent } from 'react';
import {
	QrcodeCanvas,
	type QrcodeColorEffect,
	type QrcodeStyle,
	useQrcodeDownload,
} from 'react-qrcode-pretty';
import './App.css';

const QrcodeStyleOptions: QrcodeStyle[] = [
	'standard',
	'rounded',
	'dots',
	'circle',
	'fluid',
	'reverse',
	'shower',
	'gravity',
	'morse',
	'italic',
	'inclined',
];

const QrcodeColorEffectOptions: QrcodeColorEffect[] = [
	'gradient-dark-vertical',
	'gradient-dark-horizontal',
	'gradient-dark-diagonal',
	'gradient-light-vertical',
	'gradient-light-horizontal',
	'gradient-light-diagonal',
	'colored',
	'shades',
	'none',
];

function App() {
	const [value, setValue] = useState<string>('https://example.com');
	const [eyes, setEyes] = useState<QrcodeStyle>('standard');
	const [body, setBody] = useState<QrcodeStyle>('dots');
	const [colorEyes, setColorEyes] = useState<string>('#1e40af');
	const [colorBody, setColorBody] = useState<string>('#1e40af');

	const [colorEffectEyes, setColorEffectEyes] =
		useState<QrcodeColorEffect>('none');
	const [colorEffectBody, setColorEffectBody] =
		useState<QrcodeColorEffect>('shades');

	const [bgColor, setBgColor] = useState<string>('#ffffff');
	const [isTransparent, setIsTransparent] = useState<boolean>(false);
	const [divider, setDivider] = useState<boolean>(false);

	const [imageFile, setImageFile] = useState<string | null>(null);
	const [imageName, setImageName] = useState<string>('');
	const [imageOverlap, setImageOverlap] = useState<boolean>(false);

	const [setQrcode, download, isReady] = useQrcodeDownload();

	const handleDownload = () => {
		download('qr-code'); // 1000x1000 px
	};

	const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		setImageName(file.name);

		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === 'string') {
				setImageFile(reader.result);
			}
		};
		reader.readAsDataURL(file);
	};

	const imageProp = imageFile
		? {
			src: imageFile,
			overlap: imageOverlap,
		}
		: undefined;

	return (
		<div className="app">
			<div className="card">
				<header className="card-header">
					<h1 className="title">QR Code Generator</h1>
					<p className="subtitle">
						Enter text or URL, customize style and colors, upload an image, then download your QR code.
					</p>
				</header>

				<div className="app-content">
					{/* Left column — controls */}
					<div className="controls">
						<div className="field">
							<label htmlFor="text" className="field-label">
								Text / URL
							</label>
							<input
								id="text"
								type="text"
								className="text-input"
								value={value}
								onChange={(e) => setValue(e.target.value)}
								placeholder="https://example.com"
							/>
						</div>

						<div className="field-group">
							<div className="field">
								<label htmlFor="eyes-style" className="field-label">
									Eyes style
								</label>
								<select
									id="eyes-style"
									className="select-input"
									value={eyes}
									onChange={(e) =>
										setEyes(e.target.value as QrcodeStyle)
									}
								>
									{QrcodeStyleOptions.map((style) => (
										<option key={style} value={style}>
											{style}
										</option>
									))}
								</select>
							</div>

							<div className="field">
								<label htmlFor="body-style" className="field-label">
									Body style
								</label>
								<select
									id="body-style"
									className="select-input"
									value={body}
									onChange={(e) =>
										setBody(e.target.value as QrcodeStyle)
									}
								>
									{QrcodeStyleOptions.map((style) => (
										<option key={style} value={style}>
											{style}
										</option>
									))}
								</select>
							</div>
						</div>

						<div className="field-group">
							<div className="field">
								<label className="field-label">Eyes color</label>
								<div className="color-row">
									<input
										type="color"
										className="color-input"
										value={colorEyes}
										onChange={(e) => setColorEyes(e.target.value)}
									/>
									<input
										type="text"
										className="color-text-input"
										value={colorEyes}
										onChange={(e) => setColorEyes(e.target.value)}
									/>
								</div>
							</div>

							<div className="field">
								<label className="field-label">Body color</label>
								<div className="color-row">
									<input
										type="color"
										className="color-input"
										value={colorBody}
										onChange={(e) => setColorBody(e.target.value)}
									/>
									<input
										type="text"
										className="color-text-input"
										value={colorBody}
										onChange={(e) => setColorBody(e.target.value)}
									/>
								</div>
							</div>
						</div>

						<div className="field-group">
							<div className="field">
								<label htmlFor="bg-color" className="field-label">
									Background color
								</label>
								<div className="color-row">
									<input
										id="bg-color"
										type="color"
										className="color-input"
										value={bgColor}
										onChange={(e) => setBgColor(e.target.value)}
										disabled={isTransparent}
									/>
									<input
										type="text"
										className="color-text-input"
										value={bgColor}
										onChange={(e) => setBgColor(e.target.value)}
										disabled={isTransparent}
									/>
								</div>
							</div>
						</div>

						<div className="field-group">
							<div className="field">
								<label
									htmlFor="color-effect-eyes"
									className="field-label"
								>
									Eyes color effect
								</label>
								<select
									id="color-effect-eyes"
									className="select-input"
									value={colorEffectEyes}
									onChange={(e) =>
										setColorEffectEyes(
											e.target.value as QrcodeColorEffect,
										)
									}
								>
									{QrcodeColorEffectOptions.map((style) => (
										<option key={style} value={style}>
											{style}
										</option>
									))}
								</select>
							</div>

							<div className="field">
								<label
									htmlFor="color-effect-body"
									className="field-label"
								>
									Body color effect
								</label>
								<select
									id="color-effect-body"
									className="select-input"
									value={colorEffectBody}
									onChange={(e) =>
										setColorEffectBody(
											e.target.value as QrcodeColorEffect,
										)
									}
								>
									{QrcodeColorEffectOptions.map((style) => (
										<option key={style} value={style}>
											{style}
										</option>
									))}
								</select>
							</div>
						</div>

						{/* Image upload */}
						<div className="field-group">
							<div className="field">
								<label
									htmlFor="image-upload"
									className="field-label"
								>
									Upload image (optional)
								</label>

								<label className="file-input">
									<input
										id="image-upload"
										type="file"
										accept="image/*"
										className="file-input-hidden"
										onChange={handleImageUpload}
									/>
									<span className="file-input-button">Choose file</span>
									<span className="file-input-text">{imageName || 'No file chosen'}</span>
								</label>
							</div>

							<div className="field">
								<label className="field-label">Overlap image</label>
								<div className="color-row">
									<label className="toggle">
										<input
											type="checkbox"
											checked={imageOverlap}
											onChange={(e) =>
												setImageOverlap(e.target.checked)
											}
											disabled={!imageFile}
										/>
										<span>Overlap image</span>
									</label>
								</div>
							</div>
						</div>

						<div className="toggles">
							<label className="toggle">
								<input
									type="checkbox"
									checked={isTransparent}
									onChange={(e) =>
										setIsTransparent(e.target.checked)
									}
								/>
								<span>Transparent background</span>
							</label>

							<label className="toggle">
								<input
									type="checkbox"
									checked={divider}
									onChange={(e) => setDivider(e.target.checked)}
								/>
								<span>Divider</span>
							</label>
						</div>
					</div>

					{/* Right column — preview */}
					<div className="preview">
						<div className="preview-inner">
							<QrcodeCanvas
								value={value}
								size={1000} // real size for download
								variant={{ eyes, body }}
								color={{ eyes: colorEyes, body: colorBody }}
								colorEffect={{
									eyes: colorEffectEyes,
									body: colorEffectBody,
								}}
								padding={50}
								margin={50}
								bgColor={isTransparent ? 'transparent' : bgColor}
								divider={divider}
								image={imageProp}
								onReady={setQrcode}
							/>
						</div>

						<button
							className="download-button"
							onClick={handleDownload}
							disabled={!isReady}
						>
							Download QR Code
						</button>
						<p className="preview-hint">
							High resolution (1000×1000 px) QR will be downloaded.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
