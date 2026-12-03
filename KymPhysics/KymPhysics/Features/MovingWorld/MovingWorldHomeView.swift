import SwiftUI
import WebKit

struct MovingWorldHomeView: View {
    @EnvironmentObject private var store: AppStore
    @Environment(\.standardTheme) private var theme
    @State private var readerMode: String = "beats" // "beats" | "native" | "web" | "stories"
    @State private var revealedCallouts: Set<String> = []
    @State private var storyFilter: String = "all"   // "all" | "portrait" | "topic"
    @State private var activeBeatIndex: Int = 0
    @State private var resolvedDebateChapters: Set<Int> = []
    @State private var beatPredictionDraft: String = ""
    @State private var audioNarrator = ChapterAudioNarrator()
    @State private var chapterScopeFilter: String = "all" // "all" | "spine" | "beyond"
    @State private var showReviewGuide: Bool = false
    @State private var activeStageID: String = "read"

    private var scopedChapters: [MovingWorldChapter] {
        switch chapterScopeFilter {
        case "spine":
            return store.pack.chapters.filter { PhysicsBoardsCatalog.cambridgeSpineChapters.contains($0.number) }
        case "beyond":
            return store.pack.chapters.filter { !PhysicsBoardsCatalog.cambridgeSpineChapters.contains($0.number) }
        default:
            return store.pack.chapters
        }
    }

    private var activeChapterBoards: [BookKitBoardDescriptor] {
        PhysicsBoardsCatalog.shared.boards(forChapter: activeChapter.number)
    }

    private var activeChapter: MovingWorldChapter {
        store.pack.chapters.first(where: { $0.number == store.activeMovingWorldChapter })
            ?? store.pack.chapters.first
            ?? MovingWorldChapter(
                id: "ch00",
                number: 0,
                volumeNumber: 1,
                volumeTitle: "Volume I · How Things Move",
                title: "The physicist's way of seeing",
                subtitle: "Models, measurement, powers of ten and estimation",
                hookSummary: "",
                sections: [],
                callouts: [],
                keyTerms: [],
                widgets: []
            )
    }

    private var filteredStories: [MovingWorldStory] {
        if storyFilter == "all" { return store.pack.stories }
        return store.pack.stories.filter { $0.kind == storyFilter }
    }

    var body: some View {
        ScrollViewReader { scrollProxy in
        JournalReaderPage(
            eyebrow: AppRoom.movingWorld.title,
            title: "The Moving World · Ch \(activeChapter.number): \(activeChapter.title)",
            subtitle: "\(activeChapter.volumeTitle) · \(activeChapter.subtitle)",
            headerAccessory: {
                HStack(spacing: Spacing.sm) {
                    StandardFilterChip("Interactive Beats", isSelected: readerMode == "beats") {
                        readerMode = "beats"
                    }

                    StandardFilterChip("Journal Reader", isSelected: readerMode == "native") {
                        readerMode = "native"
                    }

                    StandardFilterChip("Interactive Web Book", isSelected: readerMode == "web") {
                        readerMode = "web"
                    }

                    StandardFilterChip("95 Physics Stories", isSelected: readerMode == "stories") {
                        readerMode = "stories"
                    }

                    Button {
                        audioNarrator.narrateChapter(activeChapter)
                    } label: {
                        Label(
                            audioNarrator.isSpeaking ? "Stop Read & Listen" : "Read & Listen (\(audioNarrator.speedLabel))",
                            systemImage: audioNarrator.isSpeaking ? "stop.circle.fill" : "headphones"
                        )
                        .font(.kymaiaCaption.weight(.semibold))
                    }
                    .buttonStyle(.bordered)
                    .tint(Color.kymaiaAccent)

                    Button {
                        audioNarrator.cycleRate()
                    } label: {
                        Text(audioNarrator.speedLabel)
                            .font(.kymaiaCaption.weight(.bold))
                            .monospacedDigit()
                    }
                    .buttonStyle(.bordered)

                    Button {
                        ChapterExplainerPlayer.shared.playTwoVoiceDialogue(for: activeChapter)
                    } label: {
                        Label("2-Voice Briefing", systemImage: "person.2.wave.2.fill")
                            .font(.kymaiaCaption.weight(.semibold))
                    }
                    .buttonStyle(.bordered)
                    .tint(Color.kymaiaPrimary)

                    Button {
                        showReviewGuide = true
                    } label: {
                        Label("Review guide", systemImage: "doc.text.magnifyingglass")
                            .standardType(.labelMd)
                    }
                    .buttonStyle(BookKitHairlineButtonStyle())

                    StandardThemeMenu()
                }
            }
        ) {
            ChapterExplainerMiniBar()

            // Continue where you left off + Curated Wonder Showcase Strip
            BookKitPaperCard {
                HStack(alignment: .center, spacing: StandardSpacing.sm) {
                    VStack(alignment: .leading, spacing: StandardSpacing.xxs) {
                        Text("CONTINUE WHERE YOU LEFT OFF")
                            .standardType(.labelSm)
                            .tracking(1.0)
                            .foregroundStyle(theme.bookKitPalette.eyebrowColor)
                        Text("Ch \(activeChapter.number) · \(activeChapter.title)")
                            .standardType(.headlineSm)
                            .foregroundStyle(theme.ink)
                    }
                    Spacer(minLength: StandardSpacing.sm)
                    Button("Review guide") {
                        showReviewGuide = true
                    }
                    .buttonStyle(BookKitHairlineButtonStyle())
                }
            }

            BookKitWonderShowcaseStrip(
                kicker: "WONDER SHOWCASE · INTERACTIVE PHYSICS LABS",
                subtitle: "Jump straight into a live model across Volumes I–IV.",
                vignettes: PhysicsBoardsCatalog.wonderVignettes
            ) { vignette in
                store.activeMovingWorldChapter = vignette.chapterNumber
                if !vignette.widgetId.isEmpty {
                    store.activeWidgetId = vignette.widgetId
                    store.selectedRoom = .labsExplorers
                }
            }

            // Scope filter (All 16 | Cambridge 8 Spine | Beyond School) + Chapter Strip
            FlowLayout(spacing: StandardSpacing.xs) {
                StandardFilterChip("All 16", isSelected: chapterScopeFilter == "all") { chapterScopeFilter = "all" }
                StandardFilterChip("Cambridge 8 Spine", isSelected: chapterScopeFilter == "spine") { chapterScopeFilter = "spine" }
                StandardFilterChip("Beyond School", isSelected: chapterScopeFilter == "beyond") { chapterScopeFilter = "beyond" }
            }

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: Spacing.xs) {
                    ForEach(scopedChapters) { ch in
                        StandardFilterChip("Ch \(ch.number) · \(ch.title)", isSelected: store.activeMovingWorldChapter == ch.number) {
                            store.activeMovingWorldChapter = ch.number
                            activeBeatIndex = 0
                            beatPredictionDraft = ""
                        }
                    }
                }
            }

            BookKitScrollStageBar(
                stages: [
                    BookKitScrollStageItem(id: "read", title: "1. Read"),
                    BookKitScrollStageItem(id: "boards", title: "2. Boards (\(activeChapterBoards.count))"),
                    BookKitScrollStageItem(id: "try", title: "3. Labs"),
                    BookKitScrollStageItem(id: "pulse", title: "4. Pulse"),
                ],
                activeStage: activeStageID
            ) { next in
                activeStageID = next
                if next == "try", let firstW = store.pack.widgets.first(where: { $0.chapter == activeChapter.number }) {
                    store.activeWidgetId = firstW.id
                    store.selectedRoom = .labsExplorers
                    return
                }
                if next == "boards" || next == "pulse" {
                    readerMode = "native"
                } else if next == "read", readerMode == "stories" || readerMode == "web" {
                    readerMode = "native"
                }
                let targetId = "stage-\(next)"
                DispatchQueue.main.async {
                    withAnimation(.easeInOut(duration: 0.25)) {
                        scrollProxy.scrollTo(targetId, anchor: .top)
                    }
                }
            }

            if readerMode == "web" {
                JournalCard {
                    VStack(alignment: .leading, spacing: Spacing.sm) {
                        HStack {
                            JournalBadge(text: "Offline Interactive Web Edition", tone: .accent)
                            Text("Includes all 45+ embedded WebGL/Canvas simulations & margin equations")
                                .font(.kymaiaCaption)
                                .foregroundStyle(Color.kymaiaMutedInk)
                            Spacer()
                        }
                        MovingWorldWebBookView(chapterNumber: activeChapter.number, store: store)
                            .frame(minHeight: 680)
                            .clipShape(RoundedRectangle(cornerRadius: CornerRadius.md, style: .continuous))
                    }
                }
            } else if readerMode == "stories" {
                JournalSection(
                    title: "95 Historical & Everyday Physics Stories",
                    subtitle: "Portraits of Galileo, Newton, Faraday, Maxwell, Bhaskara, Raman & C.V. Boys alongside Mumbai everyday physics"
                ) {
                    HStack(spacing: Spacing.sm) {
                        StandardFilterChip("All (\(store.pack.stories.count))", isSelected: storyFilter == "all") { storyFilter = "all" }
                        StandardFilterChip("Physicist Portraits", isSelected: storyFilter == "portrait") { storyFilter = "portrait" }
                        StandardFilterChip("Everyday & Deep Topics", isSelected: storyFilter == "topic") { storyFilter = "topic" }
                    }

                    LazyVGrid(
                        columns: [GridItem(.flexible(), spacing: Spacing.md), GridItem(.flexible(), spacing: Spacing.md)],
                        spacing: Spacing.md
                    ) {
                        ForEach(filteredStories) { story in
                            JournalCard {
                                VStack(alignment: .leading, spacing: Spacing.xs) {
                                    HStack {
                                        JournalBadge(
                                            text: story.kind == "portrait" ? "Portrait" : "Deep Dive",
                                            tone: story.kind == "portrait" ? .accent : .neutral
                                        )
                                        Spacer()
                                    }
                                    Text(story.title)
                                        .font(.kymaiaHeadline)
                                        .foregroundStyle(Color.kymaiaInk)
                                    Text(story.excerpt)
                                        .font(.kymaiaReadingBody)
                                        .foregroundStyle(Color.kymaiaMutedInk)
                                        .lineLimit(5)
                                }
                            }
                        }
                    }
                }
            } else if readerMode == "beats" {
                let beats = PhysicsChapterBeatEngine.beats(for: activeChapter)
                let clampedIndex = min(max(0, activeBeatIndex), max(0, beats.count - 1))
                let currentBeat = beats[clampedIndex]
                let isGateLocked: Bool = {
                    if currentBeat.kind == .misconceptionDebate {
                        return !resolvedDebateChapters.contains(activeChapter.number)
                    }
                    if let callout = currentBeat.callout, currentBeat.requiresInteractionToAdvance {
                        return !revealedCallouts.contains(callout.id)
                    }
                    return false
                }()

                JournalCard {
                    VStack(alignment: .leading, spacing: Spacing.md) {
                        HStack(spacing: Spacing.xs) {
                            JournalBadge(text: "Beat \(clampedIndex + 1) of \(beats.count)", tone: .accent)
                            JournalBadge(text: currentBeat.kind.rawValue, tone: .neutral)
                            Spacer()
                            Button {
                                audioNarrator.narrateBeat(currentBeat, chapterId: activeChapter.id)
                            } label: {
                                Label(
                                    audioNarrator.isSpeaking ? "Pause Beat Audio" : "Listen to Beat (\(audioNarrator.speedLabel))",
                                    systemImage: audioNarrator.isSpeaking ? "pause.circle.fill" : "speaker.wave.2.fill"
                                )
                                .font(.kymaiaCaption.weight(.semibold))
                            }
                            .buttonStyle(SessionGhostButtonStyle())
                        }

                        // Segmented Brilliant-style Beat Progress Bar
                        HStack(spacing: Spacing.xxs) {
                            ForEach(beats) { beat in
                                Button {
                                    if beat.index <= clampedIndex || !isGateLocked {
                                        activeBeatIndex = beat.index
                                    }
                                } label: {
                                    RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                                        .fill(
                                            beat.index < clampedIndex
                                                ? Color.kymaiaSuccess
                                                : (beat.index == clampedIndex ? Color.kymaiaPrimary : Color.kymaiaControlFill)
                                        )
                                        .frame(height: 8)
                                }
                                .buttonStyle(.plain)
                            }
                        }

                        Text(currentBeat.title)
                            .font(.kymaiaTitle2)
                            .foregroundStyle(Color.kymaiaInk)

                        Text(currentBeat.narrativeBody)
                            .font(.kymaiaReadingBody)
                            .foregroundStyle(Color.kymaiaInk)

                        if let callout = currentBeat.callout {
                            let parts = callout.body.components(separatedBy: "???")
                            let promptPart = parts.first?.trimmingCharacters(in: .whitespacesAndNewlines) ?? callout.body
                            let answerPart = parts.count > 1 ? parts[1].trimmingCharacters(in: .whitespacesAndNewlines) : nil

                            VStack(alignment: .leading, spacing: Spacing.sm) {
                                HStack {
                                    Label(callout.badgeText, systemImage: callout.symbolName)
                                        .font(.kymaiaCaption.weight(.bold))
                                        .foregroundStyle(Color.kymaiaPrimary)
                                    Spacer()
                                    if revealedCallouts.contains(callout.id) {
                                        JournalBadge(text: "Gate Unlocked ✓", tone: .success)
                                    } else if currentBeat.requiresInteractionToAdvance {
                                        JournalBadge(text: "Predict/Check to Unlock Next Beat", tone: .warning)
                                    }
                                }

                                Text(callout.title)
                                    .font(.kymaiaHeadline)
                                    .foregroundStyle(Color.kymaiaInk)

                                Text(promptPart)
                                    .font(.kymaiaReadingBody)
                                    .foregroundStyle(Color.kymaiaInk)

                                if !revealedCallouts.contains(callout.id) {
                                    LearnerTextInput(
                                        placeholder: "Write your physical prediction or reasoning before unlocking...",
                                        text: $beatPredictionDraft
                                    )

                                    Button {
                                        revealedCallouts.insert(callout.id)
                                        let frac = Double(clampedIndex + 1) / Double(max(1, beats.count))
                                        store.updateChapterProgress(
                                            chapterNumber: activeChapter.number,
                                            fraction: frac,
                                            addPrediction: callout.kind == "predict",
                                            addCheck: callout.kind != "predict"
                                        )
                                    } label: {
                                        Label("Commit Prediction & Unlock Explanation", systemImage: "lock.open.fill")
                                    }
                                    .buttonStyle(.borderedProminent)
                                    .tint(Color.kymaiaPrimary)
                                } else if let ans = answerPart {
                                    Divider()
                                    Text(ans)
                                        .font(.kymaiaReadingBody)
                                        .foregroundStyle(Color.kymaiaSuccess)
                                }
                            }
                            .padding(Spacing.md)
                            .background(
                                RoundedRectangle(cornerRadius: CornerRadius.small, style: .continuous)
                                    .fill(Color.kymaiaControlFill)
                            )
                        }

                        // Previous / Next Beat Navigation Bar
                        HStack(spacing: Spacing.sm) {
                            Button {
                                if clampedIndex > 0 {
                                    activeBeatIndex = clampedIndex - 1
                                }
                            } label: {
                                Label("Previous Beat", systemImage: "chevron.left")
                            }
                            .buttonStyle(SessionGhostButtonStyle())
                            .disabled(clampedIndex == 0)

                            Spacer()

                            if clampedIndex < beats.count - 1 {
                                Button {
                                    activeBeatIndex = clampedIndex + 1
                                    beatPredictionDraft = ""
                                    let frac = Double(clampedIndex + 2) / Double(max(1, beats.count))
                                    store.updateChapterProgress(chapterNumber: activeChapter.number, fraction: frac)
                                } label: {
                                    Label(
                                        isGateLocked ? "Complete Gate Above to Unlock" : "Next Beat (\(clampedIndex + 2)/\(beats.count))",
                                        systemImage: isGateLocked ? "lock.fill" : "arrow.right.circle.fill"
                                    )
                                }
                                .buttonStyle(.borderedProminent)
                                .tint(isGateLocked ? Color.kymaiaMutedInk : Color.kymaiaPrimary)
                                .disabled(isGateLocked)
                            } else {
                                Button {
                                    store.updateChapterProgress(chapterNumber: activeChapter.number, fraction: 1.0, addCheck: true)
                                } label: {
                                    Label("Complete Chapter \(activeChapter.number) ✓", systemImage: "checkmark.seal.fill")
                                }
                                .buttonStyle(BrassButtonStyle())
                            }
                        }
                    }
                }

                if currentBeat.kind == .interactiveLabAndFormula {
                    PhysicsIntuitionFormulaBridgeCard(bridge: activeChapter.intuitionToFormula)

                    let chapterWidgets = store.pack.widgets.filter { $0.chapter == activeChapter.number }
                    if !chapterWidgets.isEmpty {
                        JournalCard {
                            VStack(alignment: .leading, spacing: Spacing.xs) {
                                Text("Launch Linked Chapter \(activeChapter.number) Simulations")
                                    .font(.kymaiaSubheadline.weight(.semibold))
                                FlowLayout(spacing: Spacing.xs) {
                                    ForEach(chapterWidgets) { widget in
                                        Button {
                                            store.activeWidgetId = widget.id
                                            store.selectedRoom = .labsExplorers
                                        } label: {
                                            Label(widget.title, systemImage: widget.is3D ? "cube.transparent.fill" : "slider.horizontal.3")
                                                .font(.kymaiaCaption.weight(.semibold))
                                        }
                                        .buttonStyle(.bordered)
                                    }
                                }
                            }
                        }
                    }
                } else if currentBeat.kind == .misconceptionDebate {
                    PhysicsDebateCardView(
                        scenario: PhysicsDebateCatalog.scenario(forChapter: activeChapter.number),
                        onResolvedCorrectly: {
                            resolvedDebateChapters.insert(activeChapter.number)
                            store.updateChapterProgress(
                                chapterNumber: activeChapter.number,
                                fraction: Double(clampedIndex + 1) / Double(max(1, beats.count)),
                                addCheck: true
                            )
                        }
                    )
                }
            } else {
                // Native Apple Journal Reader Mode
                // Key Terms & Linked Simulations Bar
                JournalCard {
                    VStack(alignment: .leading, spacing: Spacing.sm) {
                        HStack {
                            JournalBadge(text: activeChapter.volumeTitle, tone: .accent)
                            Spacer()
                            Button {
                                store.updateChapterProgress(chapterNumber: activeChapter.number, fraction: 1.0, addCheck: true)
                            } label: {
                                Label("Mark Chapter Read", systemImage: "checkmark.circle.fill")
                                    .font(.kymaiaCaption.weight(.semibold))
                            }
                            .buttonStyle(BrassButtonStyle())
                        }

                        if !activeChapter.keyTerms.isEmpty {
                            Text("Key Concepts & Vocabulary")
                                .font(.kymaiaCaption.weight(.semibold))
                                .foregroundStyle(Color.kymaiaMutedInk)
                            FlowLayout(spacing: Spacing.xs) {
                                ForEach(activeChapter.keyTerms, id: \.self) { term in
                                    JournalBadge(text: term, tone: .neutral)
                                }
                            }
                        }

                        let chapterWidgets = store.pack.widgets.filter { $0.chapter == activeChapter.number }
                        if !chapterWidgets.isEmpty {
                            Divider()
                            Text("Interactive Simulations in Chapter \(activeChapter.number)")
                                .font(.kymaiaCaption.weight(.semibold))
                                .foregroundStyle(Color.kymaiaSecondary)
                            FlowLayout(spacing: Spacing.xs) {
                                ForEach(chapterWidgets) { widget in
                                    Button {
                                        store.activeWidgetId = widget.id
                                        store.selectedRoom = .labsExplorers
                                    } label: {
                                        Label(widget.title, systemImage: widget.is3D ? "cube.transparent.fill" : "slider.horizontal.3")
                                            .font(.kymaiaCaption.weight(.semibold))
                                    }
                                    .buttonStyle(.bordered)
                                }
                            }
                        }
                    }
                }

                // Brilliant-Style Visual Intuition -> Formula Bridge + Peer Misconception Debate
                PhysicsIntuitionFormulaBridgeCard(bridge: activeChapter.intuitionToFormula)

                PhysicsDebateCardView(
                    scenario: PhysicsDebateCatalog.scenario(forChapter: activeChapter.number),
                    onResolvedCorrectly: {
                        resolvedDebateChapters.insert(activeChapter.number)
                    }
                )

                // Chapter Sections
                JournalSection(
                    title: "Chapter \(activeChapter.number) Narrative Sections",
                    subtitle: "First-principles explanations grounded in Mumbai observations and classical experiments"
                ) {
                    VStack(spacing: Spacing.md) {
                        ForEach(activeChapter.sections) { sec in
                            JournalCard {
                                VStack(alignment: .leading, spacing: Spacing.sm) {
                                    Text(sec.heading)
                                        .font(.kymaiaTitle3)
                                        .foregroundStyle(Color.kymaiaInk)
                                    Text(sec.excerpt)
                                        .font(.kymaiaReadingBody)
                                        .foregroundStyle(Color.kymaiaInk)
                                }
                            }
                            .id(sec.id)
                        }
                    }
                }
                .id("stage-read")

                // Interactive Callouts (:::predict, :::check, :::careful, :::school, :::five, :::try)
                if !activeChapter.callouts.isEmpty {
                    JournalSection(
                        title: "Predict First, Common Traps & 5-Minute Derivations",
                        subtitle: "Commit to a prediction before revealing the physical mechanism"
                    ) {
                        VStack(spacing: Spacing.md) {
                            ForEach(activeChapter.callouts) { callout in
                                let parts = callout.body.components(separatedBy: "???")
                                let promptPart = parts.first?.trimmingCharacters(in: .whitespacesAndNewlines) ?? callout.body
                                let answerPart = parts.count > 1 ? parts[1].trimmingCharacters(in: .whitespacesAndNewlines) : nil

                                JournalCard {
                                    VStack(alignment: .leading, spacing: Spacing.sm) {
                                        HStack {
                                            Label(callout.badgeText, systemImage: callout.symbolName)
                                                .font(.kymaiaCaption.weight(.bold))
                                                .foregroundStyle(Color.kymaiaPrimary)
                                            Spacer()
                                        }
                                        Text(callout.title)
                                            .font(.kymaiaHeadline)
                                            .foregroundStyle(Color.kymaiaInk)
                                        Text(promptPart)
                                            .font(.kymaiaReadingBody)
                                            .foregroundStyle(Color.kymaiaInk)

                                        if let ans = answerPart {
                                            if revealedCallouts.contains(callout.id) {
                                                Divider()
                                                Text(ans)
                                                    .font(.kymaiaReadingBody)
                                                    .foregroundStyle(Color.kymaiaSecondary)
                                            } else {
                                                Button("Commit Prediction & Reveal Explanation") {
                                                    revealedCallouts.insert(callout.id)
                                                    store.updateChapterProgress(
                                                        chapterNumber: activeChapter.number,
                                                        fraction: 0.5,
                                                        addPrediction: true
                                                    )
                                                }
                                                .buttonStyle(.bordered)
                                                .tint(Color.kymaiaPrimary)
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                // Interactive Byrne Worked-Example & Misconception Boards for Active Chapter
                if !activeChapterBoards.isEmpty {
                    JournalSection(
                        title: "Interactive Byrne Physics Boards · Chapter \(activeChapter.number)",
                        subtitle: "Play step-by-step worked derivations, test predictions, or expose common misconceptions offline"
                    ) {
                        VStack(spacing: StandardSpacing.md) {
                            ForEach(activeChapterBoards) { board in
                                BookKitPaperCard {
                                    BookKitBoardDisclosure(
                                        board: board,
                                        boardsRootURL: PhysicsBoardsCatalog.boardsRootURL,
                                        chapterInvariant: activeChapter.intuitionToFormula.ahaInvariant
                                    )
                                }
                            }
                        }
                    }
                    .id("stage-boards")
                }

                // Chapter-End Confidence Pulse (Zero-Migration UserDefaults)
                BookKitChapterPulsePills(
                    chapterNumber: activeChapter.number,
                    store: PhysicsBoardsCatalog.pulseStore,
                    prompt: "How did Chapter \(activeChapter.number) (\(activeChapter.title)) feel?"
                )
                .id("stage-pulse")
            }
        }
        .sheet(isPresented: $showReviewGuide) {
            BookKitChapterReviewGuideSheet(
                data: PhysicsBoardsCatalog.reviewGuideData(for: activeChapter)
            ) { anchorId in
                readerMode = "native"
                DispatchQueue.main.async {
                    withAnimation(.easeInOut(duration: 0.25)) {
                        scrollProxy.scrollTo(anchorId, anchor: .top)
                    }
                }
            }
        }
        }
    }
}

// MARK: - Offline WKWebView Wrapper for The Moving World Book

#if os(macOS)
struct MovingWorldWebBookView: NSViewRepresentable {
    let chapterNumber: Int
    let store: AppStore

    func makeCoordinator() -> MovingWorldBridgeController {
        MovingWorldBridgeController(store: store)
    }

    func makeNSView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        MovingWorldBookSchemeHandler.configure(config, bridge: context.coordinator)
        let webView = WKWebView(frame: .zero, configuration: config)
        MovingWorldBookSchemeHandler.loadBook(in: webView, chapterNumber: chapterNumber)
        return webView
    }

    func updateNSView(_ webView: WKWebView, context: Context) {
        context.coordinator.store = store
        webView.callAsyncJavaScript(
            "if (window.location.hash !== h) { window.location.hash = h; }",
            arguments: ["h": "#ch\(chapterNumber)"],
            in: nil,
            in: .page,
            completionHandler: nil
        )
    }

    static func dismantleNSView(_ webView: WKWebView, coordinator: MovingWorldBridgeController) {
        webView.configuration.userContentController.removeScriptMessageHandler(forName: MovingWorldBridgeController.handlerName)
    }
}
#else
struct MovingWorldWebBookView: UIViewRepresentable {
    let chapterNumber: Int
    let store: AppStore

    func makeCoordinator() -> MovingWorldBridgeController {
        MovingWorldBridgeController(store: store)
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        MovingWorldBookSchemeHandler.configure(config, bridge: context.coordinator)
        let webView = WKWebView(frame: .zero, configuration: config)
        MovingWorldBookSchemeHandler.loadBook(in: webView, chapterNumber: chapterNumber)
        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {
        context.coordinator.store = store
        webView.callAsyncJavaScript(
            "if (window.location.hash !== h) { window.location.hash = h; }",
            arguments: ["h": "#ch\(chapterNumber)"],
            in: nil,
            in: .page,
            completionHandler: nil
        )
    }

    static func dismantleUIView(_ webView: WKWebView, coordinator: MovingWorldBridgeController) {
        webView.configuration.userContentController.removeScriptMessageHandler(forName: MovingWorldBridgeController.handlerName)
    }
}
#endif
