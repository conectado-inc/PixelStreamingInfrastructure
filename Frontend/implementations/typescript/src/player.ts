// Copyright Epic Games, Inc. All Rights Reserved.

export * from '@epicgames-ps/lib-pixelstreamingfrontend-ue5.5';
export * from '@epicgames-ps/lib-pixelstreamingfrontend-ui-ue5.5';
import { Config, PixelStreaming, Logger, LogLevel, Flags } from '@epicgames-ps/lib-pixelstreamingfrontend-ue5.5';
import { Application, PixelStreamingApplicationStyle } from '@epicgames-ps/lib-pixelstreamingfrontend-ui-ue5.5';
const PixelStreamingApplicationStyles =
    new PixelStreamingApplicationStyle();
PixelStreamingApplicationStyles.applyStyleSheet();

// expose the pixel streaming object for hooking into. tests etc.
declare global {
    interface Window { pixelStreaming: PixelStreaming; }
}

document.body.onload = function() {
    Logger.InitLogging(LogLevel.Debug, true);

	// Create a config object
	const config = new Config({ useUrlParams: true });
	config.setFlagEnabled(Flags.MatchViewportResolution, true)
	config.setFlagEnabled(Flags.UseMic, true)

	// TODO: Fix mouse lock then edit this as needed
	config.setFlagEnabled(Flags.HoveringMouseMode, true)

	// Enable for production
	// config.setFlagEnabled(Flags.HideUI, true)
	// config.setFlagEnabled(Flags.AutoConnect, true)
	// config.setFlagEnabled(Flags.AutoPlayVideo, true)

	// Create the main Pixel Streaming object for interfacing with the web-API of Pixel Streaming
	const stream = new PixelStreaming(config);

	const application = new Application({
		stream,
		onColorModeChanged: (isLightMode) => PixelStreamingApplicationStyles.setColorMode(isLightMode)
	});
	document.body.appendChild(application.rootElement);

	window.pixelStreaming = stream;
}
