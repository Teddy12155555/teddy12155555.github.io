(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ownName = "Tai-Ming Huang";
  const resourceIcons = {
    paper: "fas fa-file-alt",
    pdf: "fas fa-file-pdf",
    arxiv: "fas fa-file-alt",
    code: "fab fa-github",
    "project page": "fas fa-globe",
    project: "fas fa-globe",
    slides: "fas fa-chalkboard",
    poster: "far fa-image",
    video: "fas fa-play-circle",
    demo: "fas fa-play-circle",
    dataset: "fas fa-database",
    supplementary: "fas fa-paperclip"
  };

  function appendAuthors(element, authors) {
    const parts = authors.split(ownName);
    parts.forEach(function (part, index) {
      element.append(document.createTextNode(part));
      if (index < parts.length - 1) {
        const name = document.createElement("strong");
        name.textContent = ownName;
        element.append(name);
      }
    });
  }

  function appendVenue(element, venue) {
    venue.split("·").forEach(function (part, index) {
      const badge = document.createElement("span");
      badge.className = index === 0 ? "venue-name" : "venue-distinction";
      badge.textContent = part.trim();
      element.append(badge);
    });
  }

  function createResourceLink(link) {
    const anchor = document.createElement("a");
    const icon = document.createElement("i");
    const label = document.createElement("span");
    anchor.href = link.url;
    icon.className = resourceIcons[link.label.trim().toLowerCase()] || "fas fa-link";
    icon.setAttribute("aria-hidden", "true");
    label.textContent = link.label;
    anchor.append(icon, label);
    return anchor;
  }

  function renderExperience() {
    const list = document.querySelector("#experience-list");
    if (!list) return;

    list.replaceChildren();
    (data.experiences || []).forEach(function (experience) {
      const item = document.createElement("li");
      const period = document.createElement("p");
      const content = document.createElement("div");
      const role = document.createElement("h3");
      const organization = document.createElement("p");
      const unit = document.createElement("p");
      const mentor = document.createElement("p");
      const details = document.createElement("ul");

      item.className = "experience-item";
      period.className = "experience-period";
      period.textContent = experience.period;
      content.className = "experience-content";
      role.textContent = experience.role;
      organization.className = "experience-organization";
      organization.textContent = experience.organization;
      unit.className = "experience-unit";
      unit.textContent = experience.unit;
      mentor.className = "experience-mentor";
      mentor.textContent = experience.mentor;
      details.className = "experience-details";
      experience.details.forEach(function (detail) {
        const line = document.createElement("li");
        line.textContent = detail;
        details.append(line);
      });

      content.append(role, organization, unit, mentor, details);
      item.append(period, content);
      list.append(item);
    });
  }

  function renderAwards() {
    const list = document.querySelector("#awards-list");
    const count = document.querySelector("#award-count");
    if (!list) return;

    list.replaceChildren();
    (data.awards || []).forEach(function (award) {
      const item = document.createElement("li");
      const year = document.createElement("time");
      const title = document.createElement("p");
      const result = document.createElement("span");

      item.className = "award-item";
      year.dateTime = award.year;
      year.textContent = award.year;
      title.className = "award-title";
      title.textContent = award.title;
      result.className = "award-result";
      result.textContent = award.result;
      item.append(year, title, result);
      list.append(item);
    });

    if (count) count.textContent = String((data.awards || []).length);
  }

  function renderHighlights() {
    const list = document.querySelector("#highlights-list");
    const count = document.querySelector("#highlight-count");
    if (!list) return;

    list.replaceChildren();
    data.highlights.forEach(function (item) {
      const row = document.createElement("li");
      const time = document.createElement("time");
      const copy = document.createElement("p");
      const title = document.createElement("cite");
      const venue = document.createElement("strong");

      time.dateTime = item.date;
      time.textContent = item.date;
      title.textContent = item.title;
      venue.textContent = item.venue;

      copy.append("Our paper ", title, " has been accepted to ", venue, ".");
      row.append(time, copy);
      list.append(row);
    });

    if (count) count.textContent = String(data.highlights.length);
  }

  function renderPublications() {
    const list = document.querySelector("#publications-list");
    const count = document.querySelector("#publication-count");
    if (!list) return;

    const entries = [];
    list.replaceChildren();
    data.publications.forEach(function (publication) {
      const item = document.createElement("li");
      const media = document.createElement("div");
      const content = document.createElement("article");
      const title = document.createElement("h3");
      const authors = document.createElement("p");
      const venue = document.createElement("p");
      const tags = Array.from(new Set(publication.tags || []));

      item.className = "publication-card";
      media.className = "publication-media";
      content.className = "publication-content";
      authors.className = "publication-authors";
      venue.className = "publication-venue";
      title.textContent = publication.title;
      appendAuthors(authors, publication.authors);
      appendVenue(venue, publication.venue);

      if (publication.image) {
        const image = document.createElement("img");
        image.src = publication.image;
        image.alt = publication.title + " preview";
        image.loading = "lazy";
        image.decoding = "async";
        media.append(image);
      } else {
        media.classList.add("publication-media-placeholder");
        const icon = document.createElement("i");
        icon.className = "far fa-file-alt";
        icon.setAttribute("aria-hidden", "true");
        const placeholder = document.createElement("span");
        placeholder.className = "publication-placeholder";
        placeholder.setAttribute("aria-hidden", "true");
        placeholder.textContent = publication.venue;
        media.append(icon, placeholder);
      }

      content.append(title, authors, venue);

      if (publication.authors.includes("*")) {
        const contribution = document.createElement("p");
        contribution.className = "publication-contribution";
        contribution.textContent = "* Equal contribution.";
        content.append(contribution);
      }

      if (tags.length) {
        const topics = document.createElement("ul");
        topics.className = "publication-topics";
        topics.setAttribute("aria-label", "Research topics");
        tags.forEach(function (tag) {
          const topic = document.createElement("li");
          topic.className = "publication-topic";
          topic.textContent = tag;
          topics.append(topic);
        });
        content.append(topics);
      }

      if (publication.links.length) {
        const links = document.createElement("div");
        links.className = "publication-links";
        links.setAttribute("role", "group");
        links.setAttribute("aria-label", "Resources for " + publication.title);
        publication.links.forEach(function (link) {
          links.append(createResourceLink(link));
        });
        content.append(links);
      }

      item.append(media, content);
      list.append(item);
      entries.push({ element: item, tags: tags });
    });

    if (count) count.textContent = String(data.publications.length);
    setupPublicationFilters(entries, count);
  }

  function setupPublicationFilters(entries, count) {
    const filters = document.querySelector("#publication-filters");
    const options = document.querySelector("#publication-filter-options");
    if (!filters || !options) return;

    const tagCounts = new Map();
    const selectedTags = new Set();
    const buttons = new Map();
    entries.forEach(function (entry) {
      entry.tags.forEach(function (tag) {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      });
    });

    function updateFilter() {
      let visibleCount = 0;
      entries.forEach(function (entry) {
        const matches = selectedTags.size === 0 || entry.tags.some(function (tag) {
          return selectedTags.has(tag);
        });
        entry.element.hidden = !matches;
        if (matches) visibleCount += 1;
      });
      buttons.forEach(function (button, tag) {
        const selected = tag === null ? selectedTags.size === 0 : selectedTags.has(tag);
        button.setAttribute("aria-pressed", String(selected));
      });
      if (count) {
        count.textContent = selectedTags.size === 0
          ? String(entries.length)
          : visibleCount + " of " + entries.length;
      }
    }

    function addFilter(tag, total) {
      const button = document.createElement("button");
      const label = document.createElement("span");
      const tally = document.createElement("span");
      button.type = "button";
      button.className = "topic-filter";
      button.setAttribute("aria-controls", "publications-list");
      label.textContent = tag === null ? "All papers" : tag;
      tally.className = "filter-count";
      tally.textContent = String(total);
      button.append(label, " ", tally);
      button.addEventListener("click", function () {
        if (tag === null) {
          selectedTags.clear();
        } else if (selectedTags.has(tag)) {
          selectedTags.delete(tag);
        } else {
          selectedTags.add(tag);
        }
        updateFilter();
      });
      buttons.set(tag, button);
      options.append(button);
    }

    options.replaceChildren();
    addFilter(null, entries.length);
    Array.from(tagCounts).sort(function (a, b) {
      return b[1] - a[1];
    }).forEach(function (entry) {
      addFilter(entry[0], entry[1]);
    });
    filters.hidden = tagCounts.size === 0;
    updateFilter();
  }

  renderExperience();
  renderHighlights();
  renderPublications();
  renderAwards();
})();
