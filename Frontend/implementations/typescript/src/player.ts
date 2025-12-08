// Copyright Epic Games, Inc. All Rights Reserved.

export * from '@epicgames-ps/lib-pixelstreamingfrontend-ue5.7';
export * from '@epicgames-ps/lib-pixelstreamingfrontend-ui-ue5.7';
import { Config, PixelStreaming, Logger, LogLevel, Flags } from '@epicgames-ps/lib-pixelstreamingfrontend-ue5.7';
import { Application, PixelStreamingApplicationStyle, UIElementCreationMode } from '@epicgames-ps/lib-pixelstreamingfrontend-ui-ue5.7';
const PixelStreamingApplicationStyles =
    new PixelStreamingApplicationStyle();
PixelStreamingApplicationStyles.applyStyleSheet();

// expose the pixel streaming object for hooking into. tests etc.
declare global {
    interface Window { pixelStreaming: PixelStreaming; }
}

document.body.onload = function() {
    Logger.InitLogging(LogLevel.Warning, true);

	// Create a config object
	const config = new Config({ useUrlParams: true });

	// Create the main Pixel Streaming object for interfacing with the web-API of Pixel Streaming
	const stream = new PixelStreaming(config);
	config.setFlagEnabled(Flags.HoveringMouseMode, true)
    // static AutoConnect = 'AutoConnect' as const;
    // static AutoPlayVideo = 'AutoPlayVideo' as const;
    // static AFKDetection = 'TimeoutIfIdle' as const;
    // static HoveringMouseMode = 'HoveringMouse' as const;
    // static ForceMonoAudio = 'ForceMonoAudio' as const;
    // static ForceTURN = 'ForceTURN' as const;
    // static FakeMouseWithTouches = 'FakeMouseWithTouches' as const;
    // static IsQualityController = 'ControlsQuality' as const;
    // static MatchViewportResolution = 'MatchViewportRes' as const;
    // static StartVideoMuted = 'StartVideoMuted' as const;
    // static SuppressBrowserKeys = 'SuppressBrowserKeys' as const;
    // static UseMic = 'UseMic' as const;
    // static UseModalForTextInput = 'UseModalForTextInput' as const;
    // static UseCamera = 'UseCamera' as const;
    // static KeyboardInput = 'KeyboardInput' as const;
    // static MouseInput = 'MouseInput' as const;
    // static TouchInput = 'TouchInput' as const;
    // static GamepadInput = 'GamepadInput' as const;
    // static XRControllerInput = 'XRControllerInput' as const;
    // static WaitForStreamer = 'WaitForStreamer' as const;
    // static HideUI = 'HideUI' as const;
    // static EnableCaptureTimeExt = 'EnableCaptureTimeExt' as const;
    // static BrowserSendOffer = 'BrowserSendOffer' as const;
    // static LatencyCSV = 'LatencyCSV' as const;
	const application = new Application({
		stream,
		onColorModeChanged: (isLightMode) => PixelStreamingApplicationStyles.setColorMode(isLightMode),
		// settingsPanelConfig: {
		// 	isEnabled : false,
		// 	visibilityButtonConfig : { creationMode : UIElementCreationMode.Disable }
		// },
		// statsPanelConfig: {
		// 	isEnabled: false,
		// 	visibilityButtonConfig : { creationMode : UIElementCreationMode.Disable }
		// },
		// fullScreenControlsConfig: {
		// 	creationMode: UIElementCreationMode.Disable,
		// },
		// xrControlsConfig: {
		// 	creationMode: UIElementCreationMode.Disable,
		// },
		// videoQpIndicatorConfig: {
		// 	disableIndicator: true,
		// },
	});
	document.body.appendChild(application.rootElement);

	window.pixelStreaming = stream;
}
