import Foundation
import XCTest
@testable import KymPhysics

final class PhysicsBoardsAndTypingGuideTests: XCTestCase {
    func testAllPhysicsBoardsLoadAndCoverAll16Chapters() {
        let catalog = PhysicsBoardsCatalog.shared
        XCTAssertGreaterThanOrEqual(catalog.all.count, 44, "Expected full 16-chapter Physics board catalog")

        for ch in 0...15 {
            let inCh = catalog.boards(forChapter: ch)
            XCTAssertTrue(inCh.contains(where: { $0.kind == .example }), "Chapter \(ch) missing .example board")
            XCTAssertTrue(inCh.contains(where: { $0.kind == .mistake }), "Chapter \(ch) missing .mistake board")
        }
    }

    func testEveryQuantitativePhysicsBuggyRuleTrapRoutesToMistakeBoard() {
        let catalog = PhysicsBoardsCatalog.shared
        var trapCount = 0
        for tpl in QuantitativePhysicsEngine.templates {
            for trap in tpl.traps {
                trapCount += 1
                let board = catalog.mistakeBoard(forId: trap.id, chapterNumber: tpl.chapter)
                XCTAssertNotNil(board, "Trap \(trap.id) in Ch \(tpl.chapter) failed to resolve a .mistake board")
                XCTAssertEqual(board?.kind, .mistake)
            }
        }
        XCTAssertGreaterThanOrEqual(trapCount, 30)
    }

    func testNoChecksMjsBundledInAppResources() {
        guard let root = PhysicsBoardsCatalog.boardsRootURL else {
            XCTFail("Missing MovingWorldBook/boards directory")
            return
        }
        XCTAssertFalse(FileManager.default.fileExists(atPath: root.appendingPathComponent("checks.mjs").path))
        XCTAssertTrue(FileManager.default.fileExists(atPath: root.appendingPathComponent("manifest.json").path))
    }

    func testPhysicsTypingGuideProducesRelevantHintsWithoutPlainNumericClutter() {
        XCTAssertTrue(ScienceAnswerTypingGuide.hints(for: .physics, expectedText: "24").isEmpty)
        let hints = ScienceAnswerTypingGuide.hints(for: .physics, expectedText: "3.0 * 10^8 m/s and 4.7 Ω, a = 9.8 m/s^2")
        let ids = Set(hints.map(\.id))
        XCTAssertTrue(ids.contains("scientific"))
        XCTAssertTrue(ids.contains("si-units"))
        XCTAssertTrue(ids.contains("greek"))
    }
}
