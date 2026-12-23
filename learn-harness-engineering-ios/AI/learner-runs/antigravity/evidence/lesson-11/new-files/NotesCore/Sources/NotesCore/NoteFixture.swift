import Foundation

public enum NoteFixture {
    public static func parse(id: String, text: String) -> Note {
        let parts = text.components(separatedBy: "\n\n")
        return Note(
            id: id,
            title: parts.first ?? "",
            markdown: parts.dropFirst().joined(separator: "\n\n")
        )
    }
}
