"""The AI-guided tour: guide texts to copy into an AI, and the way from stop to stop."""
from html import escape

PATHWAY = "ai-guided-tour"
HEADINGS = ("QUESTION", "FACTS", "PATH", "FINISH")


class Tour:
    def __init__(self, content, pathway):
        self.steps = pathway["steps"]
        self.names = [step["resource"] for step in self.steps]
        folder = content / "guides"
        self.opening = (folder / "opening.txt").read_text(encoding="utf-8").strip()
        self.guides = {path.stem: path.read_text(encoding="utf-8").strip()
                       for path in folder.glob("*.txt") if path.stem != "opening"}
        if set(self.names) != self.guides.keys():
            raise ValueError(f"Stops and guides of the tour differ: {sorted(set(self.names) ^ self.guides.keys())}")
        for name, guide in self.guides.items():
            if [line for line in guide.splitlines() if line.isupper()] != list(HEADINGS):
                raise ValueError(f"The guide {name} needs the headings {', '.join(HEADINGS)} in this order")
            if "$" in guide or "\\" in guide:
                raise ValueError(f"The guide {name} must be plain text without TeX")

    def text(self, item):
        """Everything that a student pastes into an AI at one stop."""
        parts = "\n".join(f'- "{part.id}": {part.title}' for part in item.parts)
        return f'{self.opening}\n\nTHIS STOP: {item.meta["title"]}\n\n{self.guides[item.id]}\n\nPAGE\n{parts}\n'

    def invitation(self, item):
        """The guide text, placed after the first part so that the guess comes before the AI."""
        if item.id not in self.guides:
            return ""
        lines = self.text(item).count("\n")
        return (
            '<section class="tour-guide" aria-labelledby="your-guide"><h2 id="your-guide">Take a guide with you</h2>'
            '<p>Have you written down your guess? Then open a new chat with an AI of your choice and paste the guide text. '
            'It asks the AI to lead you with questions, one at a time, and to keep the answers to itself until you have found them. '
            'Keep the chat and this page side by side.</p>'
            f'<p class="tour-copy"><button type="button" class="btn primary" data-copy="guide-text" hidden>Copy the guide text</button> '
            '<span role="status"></span></p>'
            f'<details><summary>Show the guide text ({lines} lines). It contains the answers of this stop.</summary>'
            f'<pre id="guide-text" class="guide-text">{escape(self.text(item))}</pre></details>'
            '<p>Without an AI, go on below. The page has everything you need.</p></section>'
        )

    def position(self, item):
        if item.id not in self.names:
            return ""
        index = self.names.index(item.id)
        return (f'<p class="tour-position"><a href="{{{{root}}}}pathways/{PATHWAY}.html#{self.steps[index]["id"]}">'
                f'AI-guided tour</a> · Stop {index + 1} of {len(self.names)}</p>')

    def navigation(self, item, link):
        """Mark a stop as done and go on. link(name) gives the anchor of another stop."""
        if item.id not in self.names:
            return ""
        index = self.names.index(item.id)
        links = f'<div><span>Tour</span><a href="{{{{root}}}}pathways/{PATHWAY}.html">All stops</a></div>'
        if index:
            links = f'<div><span>Previous stop</span>{link(self.names[index - 1])}</div>' + links
        if index + 1 < len(self.names):
            links += f'<div><span>Next stop</span>{link(self.names[index + 1])}</div>'
        return (
            f'<p class="tour-done"><label><input type="checkbox" data-tour-stop="{item.id}" disabled> '
            'I explained this stop with everything closed.</label></p>'
            f'<nav class="book-nav" aria-label="Stops of the AI-guided tour">{links}</nav>'
            '<script defer src="{{root}}assets/js/tour.js"></script>'
        )
