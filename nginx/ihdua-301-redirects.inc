# IHDUA WordPress → current site 301s.
# Included inside both HTTP and HTTPS server blocks.
# Matches paths with or without a trailing slash. Query strings are preserved by nginx.

# --- Exact old URLs (optional trailing slash) ---

location ~* ^/previous-projects/health-hygiene/?$ {
    return 301 https://ihdua.org/health;
}

location ~* ^/rural-education/leadership-human-values/?$ {
    return 301 https://ihdua.org/education;
}

location ~* ^/organic-farming/organic-pesticides-how-to-make-them/?$ {
    return 301 https://ihdua.org/farmers;
}

location ~* ^/wp-content/uploads/2023/08/IHDUA-Annual-Report-2014\.pdf/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/Initiative/rural-education/?$ {
    return 301 https://ihdua.org/education;
}

location ~* ^/Initiative/previous-projects/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/rural-education/mullur-school-mysuru/?$ {
    return 301 https://ihdua.org/education;
}

location ~* ^/privacy/?$ {
    return 301 https://ihdua.org/privacy-policy;
}

location ~* ^/organic-farming/indian-organic-manure-vermicompost/?$ {
    return 301 https://ihdua.org/farmers;
}

location ~* ^/model-village/increase-the-green-cover/?$ {
    return 301 https://ihdua.org/increase-the-green-cover;
}

location ~* ^/women-empowerment/microfinance-initiatives/?$ {
    return 301 https://ihdua.org/micro-finance-initiative;
}

location ~* ^/terms-condition/?$ {
    return 301 https://ihdua.org/terms-and-conditions;
}

location ~* ^/wp-content/uploads/2023/08/IHDUA-FCRA-Certification-India\.pdf/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/organic-farming/indian-organic-manure-a-sustainable-and-eco-friendly-option-for-crop-production/?$ {
    return 301 https://ihdua.org/farmers;
}

location ~* ^/women-empowerment/vocational-trainings/?$ {
    return 301 https://ihdua.org/skills-and-employment;
}

location ~* ^/blog/products/?$ {
    return 301 https://ihdua.org/blog;
}

location ~* ^/Initiative/women-empowerment/?$ {
    return 301 https://ihdua.org/women-empowerment;
}

location ~* ^/about-us/?$ {
    return 301 https://ihdua.org/about;
}

location ~* ^/organic-farming/goshala/?$ {
    return 301 https://ihdua.org/farmers;
}

location ~* ^/wp-content/uploads/2023/08/IHDUA-Annual-Report-2018\.pdf/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/wp-content/uploads/2023/08/IHDUA-Annual-Report-2015\.pdf/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/organic-farming/organic-vegetable-cultivation/?$ {
    return 301 https://ihdua.org/farmers;
}

location ~* ^/previous-projects/women-empowerment/?$ {
    return 301 https://ihdua.org/women-empowerment;
}

location ~* ^/rural-education/adarsha-academy-krs/?$ {
    return 301 https://ihdua.org/adarsha-academy;
}

location ~* ^/programs-and-initiatives/?$ {
    return 301 https://ihdua.org/programmes;
}

location ~* ^/organic-farming/organic-pesticides-what-they-are-and-why-to-use-them/?$ {
    return 301 https://ihdua.org/farmers;
}

location ~* ^/rural-education/youth-empowerment/?$ {
    return 301 https://ihdua.org/youth;
}

location ~* ^/wp-content/uploads/2023/08/IHDUA-Annual-Report-2017\.pdf/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/rural-education/leadership-human-values/feed/?$ {
    return 301 https://ihdua.org/education;
}

location ~* ^/wp-content/uploads/2023/08/IHDUA-12A-Certification-India\.pdf/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/Initiative/previous-projects/feed/?$ {
    return 301 https://ihdua.org/;
}

location = /wp-includes/js/wp-emoji-release.min.js {
    return 301 https://ihdua.org/;
}

location ~* ^/blog-posts/?$ {
    return 301 https://ihdua.org/blog;
}

location ~* ^/home/?$ {
    return 301 https://ihdua.org/;
}

location ~* ^/model-village/increase-the-green-cover/feed/?$ {
    return 301 https://ihdua.org/increase-the-green-cover;
}

location ~* ^/Initiative/organic-farming/?$ {
    return 301 https://ihdua.org/farmers;
}

location ~* ^/donor-refund-policy/?$ {
    return 301 https://ihdua.org/donate;
}

# --- WordPress leftovers ---

location ^~ /wp-content/uploads/ {
    return 301 https://ihdua.org/;
}

location ^~ /wp-content/plugins/ {
    return 301 https://ihdua.org/;
}

location ~ ^/wp-.*\.php$ {
    return 301 https://ihdua.org/;
}
