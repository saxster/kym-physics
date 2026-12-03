import Foundation
import SwiftUI

/// Single-source Physics catalog wrapping `KymBookKit`'s shared `BookKitBoardCatalog`,
/// `BookKitChapterPulseStore`, Wonder Showcase vignettes, and 1-page Review Guide data builder.
enum PhysicsBoardsCatalog {
    static var boardsRootURL: URL? {
        if let bookDir = MovingWorldBookSchemeHandler.resolvedBookDirectory() {
            let bundled = bookDir.appendingPathComponent("boards", isDirectory: true)
            if FileManager.default.fileExists(atPath: bundled.appendingPathComponent("manifest.json").path) {
                return bundled
            }
        }
        #if DEBUG
        let debugSourcePath: String? = #filePath
        #else
        let debugSourcePath: String? = nil
        #endif
        return BookKitBoardCatalog.resolveBoardsDirectory(
            subdirectory: "MovingWorldBook/boards",
            sourceFilePath: debugSourcePath,
            parentsUpToTargetRoot: 3,
            relativeSourceSubpath: "Resources/MovingWorldBook/boards"
        )
    }

    static let shared: BookKitBoardCatalog = BookKitBoardCatalog.load(
        subject: .physics,
        boardsRootURL: boardsRootURL
    )

    @MainActor
    static let pulseStore = BookKitChapterPulseStore(subjectSlug: "physics")

    /// Chapters aligned directly to Cambridge Lower Secondary Science 8 Physics units (Units 3, 6, 9 & bridges).
    static let cambridgeSpineChapters: Set<Int> = [1, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14]

    static let wonderVignettes: [BookKitWonderVignette] = [
        BookKitWonderVignette(id: "pw-00", chapterNumber: 0, sectionCode: "0.4", widgetId: "atlas_ch00", label: "Measure Earth’s Shadow", caption: "Turn one noon shadow in Syene into Earth’s full circumference.", emblemKey: "earthStrataCompass"),
        BookKitWonderVignette(id: "pw-01", chapterNumber: 1, sectionCode: "1.3", widgetId: "atlas_ch01", label: "Speed–Time Area Lab", caption: "Watch acceleration slope and shaded distance grow live.", emblemKey: "harmonicWave"),
        BookKitWonderVignette(id: "pw-02", chapterNumber: 2, sectionCode: "2.5", widgetId: "atlas_ch02", label: "Balanced Force Floor", caption: "Why steady velocity needs zero resultant force.", emblemKey: "forensicScale"),
        BookKitWonderVignette(id: "pw-03", chapterNumber: 3, sectionCode: "3.2", widgetId: "atlas_ch03", label: "Net Force & Recoil", caption: "Test F = ma and rocket momentum conservation.", emblemKey: "orbitalField"),
        BookKitWonderVignette(id: "pw-04", chapterNumber: 4, sectionCode: "4.4", widgetId: "atlas_ch04", label: "Cliff Projectile Bench", caption: "See horizontal coast and vertical free fall stay independent.", emblemKey: "euclidCircles"),
        BookKitWonderVignette(id: "pw-05", chapterNumber: 5, sectionCode: "5.2", widgetId: "atlas_ch05", label: "Newton’s Orbital Cannon", caption: "Fire fast enough sideways to fall all the way round Earth.", emblemKey: "orbitalField"),
        BookKitWonderVignette(id: "pw-06", chapterNumber: 6, sectionCode: "6.4", widgetId: "atlas_ch06", label: "Deep Water Pressure", caption: "Probe P = ρgh and see why lake width drops out.", emblemKey: "forensicScale"),
        BookKitWonderVignette(id: "pw-07", chapterNumber: 7, sectionCode: "7.2", widgetId: "atlas_ch07", label: "Speed² Energy Surge", caption: "Double speed and watch kinetic energy jump fourfold.", emblemKey: "harmonicWave"),
        BookKitWonderVignette(id: "pw-09", chapterNumber: 9, sectionCode: "9.3", widgetId: "atlas_ch09", label: "Wave Speed & Doppler", caption: "Hear crests squash ahead of a moving whistle.", emblemKey: "harmonicWave"),
        BookKitWonderVignette(id: "pw-10", chapterNumber: 10, sectionCode: "10.3", widgetId: "atlas_ch10", label: "Mirror & Refraction Bench", caption: "Trace virtual images behind flat glass and bent rays in water.", emblemKey: "euclidCircles"),
        BookKitWonderVignette(id: "pw-12", chapterNumber: 12, sectionCode: "12.5", widgetId: "atlas_ch12", label: "Series vs Parallel Loops", caption: "Watch conserved current march around every branch.", emblemKey: "logicCircuitGraph"),
        BookKitWonderVignette(id: "pw-14", chapterNumber: 14, sectionCode: "14.2", widgetId: "atlas_ch14", label: "23.5° Tilt & Dual Tides", caption: "See why axial tilt drives summer and winter simultaneously.", emblemKey: "earthStrataCompass"),
    ]

    static func reviewGuideData(for chapter: MovingWorldChapter) -> BookKitReviewGuideData {
        let bridge = chapter.intuitionToFormula
        let carefulMistakes = chapter.callouts.filter { $0.kind == "careful" }.map(\.body)
        let candidateTerms = Array(chapter.keyTerms.prefix(8))
        var assignedIndices: Set<Int> = []

        func contextualDefinition(for term: String, in excerpt: String, heading: String) -> String {
            let sentences = excerpt
                .components(separatedBy: CharacterSet(charactersIn: ".\n"))
                .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
                .filter { $0.count > 12 }
            if let hit = sentences.first(where: { $0.localizedCaseInsensitiveContains(term) }) {
                return hit + "."
            }
            if let first = sentences.first {
                return "\(heading): \(first)."
            }
            return "\(heading) — \(chapter.title)."
        }

        var sectionTerms: [[BookKitReviewTermPill]] = Array(repeating: [], count: chapter.sections.count)
        for (termIdx, term) in candidateTerms.enumerated() {
            if let secIdx = chapter.sections.firstIndex(where: {
                $0.heading.localizedCaseInsensitiveContains(term) || $0.excerpt.localizedCaseInsensitiveContains(term)
            }) {
                let sec = chapter.sections[secIdx]
                sectionTerms[secIdx].append(
                    BookKitReviewTermPill(
                        id: "ch\(chapter.number)-term-\(termIdx)",
                        label: term,
                        definition: contextualDefinition(for: term, in: sec.excerpt, heading: sec.heading)
                    )
                )
                assignedIndices.insert(termIdx)
            }
        }
        if !chapter.sections.isEmpty {
            let lead = chapter.sections[0]
            for (termIdx, term) in candidateTerms.enumerated() where !assignedIndices.contains(termIdx) {
                sectionTerms[0].append(
                    BookKitReviewTermPill(
                        id: "ch\(chapter.number)-term-\(termIdx)",
                        label: term,
                        definition: contextualDefinition(for: term, in: lead.excerpt, heading: lead.heading)
                    )
                )
            }
        }

        let sections: [BookKitReviewSectionItem] = chapter.sections.enumerated().map { idx, sec in
            let firstSentence = sec.excerpt
                .components(separatedBy: CharacterSet(charactersIn: ".\n"))
                .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
                .first(where: { !$0.isEmpty }) ?? sec.heading
            let mistake = idx < carefulMistakes.count ? carefulMistakes[idx] : nil
            return BookKitReviewSectionItem(
                id: sec.id,
                code: "\(chapter.number).\(idx + 1)",
                heading: sec.heading,
                sayBack: firstSentence,
                mistake: mistake,
                terms: sectionTerms[idx],
                anchorId: sec.id
            )
        }
        return BookKitReviewGuideData(
            chapterNumber: chapter.number,
            title: chapter.title,
            subjectKicker: "The Moving World · Physics",
            invariant: bridge.ahaInvariant,
            formulaDisplay: bridge.formulaDisplay,
            sections: sections,
            learnerName: "Kym"
        )
    }
}
