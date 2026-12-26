"""Course pages: one overview and one page for each week, from content/courses/<course>.json."""
import json
import re
from html import escape
from pathlib import PurePosixPath

from knowledge import link_list, page_link

DAYS = (("tuesday", "Tuesday"), ("thursday", "Thursday"))
REFERENCE = re.compile(r"\[\[([a-z0-9-]+(?:#[\w-]+)?)(?:\|([^\]]+))?\]\]")


class Course:
    def __init__(self, source, name, knowledge, markdown, page_factory):
        self.folder = PurePosixPath("courses", source.stem)
        self.name = name
        self.knowledge = knowledge
        self.markdown = markdown
        self.units = json.loads(source.read_text(encoding="utf-8"))["units"]
        self.weeks = [week for unit in self.units for week in unit["weeks"]]
        self.pages = [self.week(number, week, page_factory) for number, week in enumerate(self.weeks, 1)]

    def url(self, number):
        return self.folder / f"week-{number:02}.html"

    def label(self, number):
        return f"{self.name}, week {number}"

    def link(self, reference, number, label=None):
        """Link to a resource by its ID, and let its page lead back to the week."""
        page, fragment = self.knowledge.resource(reference)
        back = (self.url(number), "main", self.label(number))
        if back not in self.knowledge.returns[page.url]:
            self.knowledge.returns[page.url].append(back)
        # The label comes from rendered Markdown and is escaped already.
        return self.knowledge.resource_link(reference) if label is None else page_link(page, fragment, "\0").replace("\0", label)

    def text(self, source, number):
        """Inline Markdown in which [[id]], [[id#section]], and [[id|label]] name resources."""
        return REFERENCE.sub(lambda match: self.link(match[1], number, match[2]), self.markdown.renderInline(source))

    def notes(self, rows):
        return '<dl class="pathway-notes">' + "".join(
            f"<div><dt>{label}</dt><dd>{text}</dd></div>" for label, text in rows) + "</dl>"

    def friday(self, day):
        """The heading of a Friday: a workbook, or an exam or clinic without one."""
        kinds = [key for key in ("work", "exam", "clinic") if key in day]
        if len(kinds) != 1:
            raise ValueError(f"A Friday needs exactly one of work, exam, or clinic: {day}")
        return kinds[0], day[kinds[0]]

    def week(self, number, week, page_factory):
        text = lambda source: self.text(source, number)
        meetings = "".join(
            f'<section class="course-day" id="{key}" data-pathway-step><h2><span>{day}</span> {escape(week[key]["question"])}</h2>'
            + self.notes([("Before class", text(week[key]["before"])), ("In class", text(week[key]["class"])),
                          ("After class", text(week[key]["after"]))]) + "</section>"
            for key, day in DAYS)
        friday = week["friday"]
        kind, value = self.friday(friday)
        heading = self.link(value, number) if kind == "work" else escape(value)
        meetings += (f'<section class="course-day" id="friday" data-pathway-step><h2><span>Friday, with the TA</span> {heading}</h2>'
                     + self.notes([("Together" if kind != "exam" else "The exam", text(friday["do"])),
                                   ("Leave with", text(friday["leave"]))]) + "</section>")
        project = f'<section><h2>Your design project</h2><p>{text(week["project"])}</p></section>' if "project" in week else ""
        neighbors = "".join(
            f'<div><span>{caption}</span>{self.week_link(other)}</div>'
            for caption, other in (("Previous week", number - 1), ("Next week", number + 1))
            if 1 <= other <= len(self.weeks))
        body = f"""
        <div class="prose" data-pathway="{self.label(number)}">
          <p class="backlink"><a href="index.html">← {self.name}, all weeks</a></p>
          <p>{text(week["opening"])}</p>
          <p class="course-decision"><strong>The decision of the week.</strong> {text(week["decision"])}</p>
          {meetings}
          {project}
          <section><h2>You can explain, with everything closed</h2>
            <ul>{"".join(f"<li>{text(item)}</li>" for item in week["explain"])}</ul>
          </section>
          <section data-pathway-step id="help"><h2>If you are stuck, or curious</h2>
            <p><strong>Review:</strong> {text(week["repair"])}.</p>
            <p><strong>Go further:</strong></p>{link_list(self.link(item, number) for item in week["more"])}
          </section>
          <nav class="book-nav" aria-label="Weeks of the course">{neighbors}</nav>
        </div>
        """
        return page_factory(self.url(number), f"Week {number} — {week['title']}",
                            f"{self.name}: {week['tuesday']['question']} {week['thursday']['question']}", body)

    def week_link(self, number):
        return f'<a href="week-{number:02}.html">Week {number} · {escape(self.weeks[number - 1]["title"])}</a>'

    def overview(self):
        """The whole semester, one row for each week."""
        output, number = "", 0
        for unit in self.units:
            rows = ""
            for week in unit["weeks"]:
                number += 1
                kind, value = self.friday(week["friday"])
                friday = self.link(value, number) if kind == "work" else f"<strong>{escape(value)}</strong>"
                rows += (f'<li id="week-{number}"><h3>{self.week_link(number)}</h3><dl>'
                         + "".join(f'<div><dt>{day[:3]}</dt><dd>{escape(week[key]["question"])}</dd></div>' for key, day in DAYS)
                         + f"<div><dt>Fri</dt><dd>{friday}</dd></div></dl></li>")
            output += f'<h2>{escape(unit["title"])}</h2><p>{escape(unit["text"])}</p><ol class="course-weeks">{rows}</ol>'
        return output
