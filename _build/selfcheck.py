"""Render the ungraded self-check from content/self-check.json."""
from html import escape
from math import isfinite

from history import registry
from learning import fields, nonempty, slug

ROUNDS = ("first", "again")
NUMBER = ("label", "target", "abs_tol", "rel_tol")
CHOICE = ("choices", "answer")


def read_topics(content):
    topics = registry(content / "self-check.json")
    used = set()
    for topic in topics:
        fields(topic, ("id", "title", "guide", *ROUNDS))
        questions = [question for name in ROUNDS for question in topic[name]]
        for item in (topic, *questions):
            if not slug(item["id"]) or item["id"] in used:
                raise ValueError(f"content/self-check.json: invalid or duplicate ID {item['id']}")
            used.add(item["id"])
        for question in questions:
            key = question["id"]
            fields(question, ("id", "prompt", "reasoning", *(CHOICE if "choices" in question else NUMBER)))
            if not nonempty(question["prompt"]) or not nonempty(question["reasoning"]):
                raise ValueError(f"{key}: prompt and reasoning are required")
            if "choices" in question:
                if len(set(question["choices"])) < 2 or question["answer"] not in range(len(question["choices"])):
                    raise ValueError(f"{key}: the answer must be the index of a choice")
            elif not all(isfinite(question[name]) for name in NUMBER[1:]):
                raise ValueError(f"{key}: expected finite numbers")
    return topics


def answer_field(question, markdown):
    key = question["id"]
    if "choices" in question:
        return '<div class="self-check-choices">' + "".join(
            f'<label><input type="radio" name="{key}" value="{index}"><span>{markdown.renderInline(choice)}</span></label>'
            for index, choice in enumerate(question["choices"])) + "</div>"
    return (f'<div class="form-row"><label for="{key}">{escape(question["label"])}</label>'
            f'<input id="{key}" name="{key}" type="text" autocomplete="off" spellcheck="false"></div>')


def question_body(question, number, markdown):
    key = question["id"]
    rule = (f'data-answer="{question["answer"]}"' if "choices" in question else
            f'data-target="{question["target"]}" data-abs-tol="{question["abs_tol"]}" data-rel-tol="{question["rel_tol"]}"')
    return (
        f'<fieldset class="self-check-question" id="q-{key}" data-question="{key}" {rule}>'
        f'<legend>Question {number}</legend>{markdown.render(question["prompt"])}{answer_field(question, markdown)}'
        f'<label class="self-check-unsure" hidden><input type="checkbox" name="{key}-unsure"> I was not sure</label>'
        '<p class="self-check-verdict" hidden></p>'
        f'<details><summary>Show the reasoning</summary>{markdown.render(question["reasoning"])}</details></fieldset>'
    )


def self_check(topics, name, knowledge, markdown):
    """One round of questions, followed by an empty result that the browser fills in."""
    body = []
    number = 0
    for topic in topics:
        page, anchor = knowledge.resource(topic["guide"])
        guide = f"{{{{root}}}}{page.url.as_posix()}#{anchor}"
        body.append(f'<section data-topic="{escape(topic["title"])}" data-guide="{guide}">'
                    f'<h3 id="{topic["id"]}">{escape(topic["title"])}</h3>')
        for question in topic[name]:
            number += 1
            body.append(question_body(question, number, markdown))
        body.append(f'<p class="self-check-review">Review: <a href="{guide}">{escape(topic["title"])}</a></p></section>')
    return (
        f'<form class="self-check" data-self-check="{name}" novalidate>{"".join(body)}'
        '<div class="self-check-actions" hidden><button type="submit" class="btn primary">Show me what to review</button>'
        '<button type="reset" class="btn ghost">Clear my answers</button></div></form>'
        '<section class="self-check-result" aria-labelledby="your-list" hidden>'
        '<h2 id="your-list" tabindex="-1">Your list</h2><div></div></section>'
        '<script type="module" src="{{root}}assets/js/self-check.js"></script>'
    )
