---
layout: home
title: خانه
permalink: /
---

# یادداشت‌های Cisco NetAcad

خلاصه‌ها، نکته‌ها، دستورها و تمرین‌های دوره‌های Cisco Networking Academy در اینجا به‌صورت درس‌به‌درس ثبت می‌شوند.

این مجموعه یادداشت‌های شخصی و آموزشی است؛ برای محتوای رسمی و آخرین نسخه دوره‌ها به پلتفرم Cisco Networking Academy مراجعه کنید.

## دوره‌ها

{% assign courses = site.pages | where: "layout", "course" | sort: "course_order" %}
{% if courses.size > 0 %}
{% for course in courses %}
- [{{ course.course_title | default: course.title }}]({{ course.url | relative_url }}){% if course.course_subtitle %} — {{ course.course_subtitle }}{% endif %}
{% endfor %}
{% else %}
هنوز دوره‌ای اضافه نشده است. برای افزودن اولین دوره، راهنمای `NETACAD_AI_GUIDE.md` را ببینید.
{% endif %}
