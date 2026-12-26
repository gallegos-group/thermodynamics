"""Guided pathways: the way from stop to stop, and the guide texts of the AI-guided tour."""
from html import escape

PATHWAY = "ai-guided-tour"
HEADINGS = ("QUESTION", "FACTS", "PATH", "FINISH")


class Tour:
    def __init__(self, content, pathways):
        # A stop may belong to several guided pathways. Its done mark counts in all of them.
        self.guided = {key: pathway for key, pathway in pathways.items() if pathway.get("guided")}
        self.places = {}
        for key, pathway in self.guided.items():
            for index, step in enumerate(pathway["steps"]):
                self.places.setdefault(step["resource"], []).append((key, index))
        names = {step["resource"] for step in pathways[PATHWAY]["steps"]}
        folder = content / "guides"
        self.opening = (folder / "opening.txt").read_text(encoding="utf-8").strip()
        self.guides = {path.stem: path.read_text(encoding="utf-8").strip()
                       for path in folder.glob("*.txt") if path.stem != "opening"}
        if names != self.guides.keys():
            raise ValueError(f"Stops and guides of the tour differ: {sorted(names ^ self.guides.keys())}")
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
        return "".join(
            f'<p class="tour-position"><a href="{{{{root}}}}pathways/{key}.html#{self.guided[key]["steps"][index]["id"]}">'
            f'{escape(self.guided[key]["title"])}</a> · Stop {index + 1} of {len(self.guided[key]["steps"])}</p>'
            for key, index in self.places.get(item.id, []))

    def navigation(self, item, link):
        """Mark a stop as done and go on. link(name) gives the anchor of another stop."""
        if item.id not in self.places:
            return ""
        output = (f'<p class="tour-done"><label><input type="checkbox" data-tour-stop="{item.id}" disabled> '
                  'I explained this stop with everything closed.</label></p>')
        for key, index in self.places[item.id]:
            title = escape(self.guided[key]["title"])
            names = [step["resource"] for step in self.guided[key]["steps"]]
            links = f'<div><span>All stops</span><a href="{{{{root}}}}pathways/{key}.html">{title}</a></div>'
            if index:
                links = f'<div><span>Previous stop</span>{link(names[index - 1])}</div>' + links
            if index + 1 < len(names):
                links += f'<div><span>Next stop</span>{link(names[index + 1])}</div>'
            output += f'<nav class="book-nav" aria-label="Stops of the pathway: {title}">{links}</nav>'
        return output + '<script defer src="{{root}}assets/js/tour.js"></script>'
