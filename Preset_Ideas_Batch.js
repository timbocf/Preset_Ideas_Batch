//@api-1.0
// Preset Ideas Batch
// author timbocf
// v1
// Draw Things
//
// One-time batch script. No interface — just press Run.
// It works through the prompt list below and generates ONE image
// for each prompt, using whatever model and settings are currently
// loaded in Draw Things. Seed is set to random (-1) so every image
// gets a fresh seed. Edit the list freely: each entry is
// { label, prompt } — the label is only used for the console log.

const thePrompts = [

    // =================================
    // ART STYLES
    // =================================

    { label: "Art style - 1960s pulp science fiction", prompt: "Hand-painted 1960s pulp science fiction magazine illustration of a woman astronaut in a retro space-age outfit standing on an alien landscape, dramatic theatrical composition, saturated colors, bold shadows, slightly exaggerated realism" },
    { label: "Art style - 1970s fashion editorial", prompt: "Vintage 1970s fashion editorial photograph of a woman in a flowing earth-toned dress on a city street, muted earthy tones, visible film grain, subtle halation, candid editorial composition" },
    { label: "Art style - Art Nouveau illustration", prompt: "Art Nouveau lithograph illustration of an elegant woman with long flowing hair surrounded by intricate botanical ornaments, flowing organic lines, pastel colors, ornate geometric framing" },
    { label: "Art style - 1990s cyberpunk anime", prompt: "Hand-painted 1990s cyberpunk anime cel illustration of a woman on a neon-lit futuristic city street, sharp ink outlines, layered painted backgrounds, dramatic shadows, neon reflections" },
    { label: "Art style - Classic film noir", prompt: "1940s black-and-white film noir photograph of a woman in a trench coat standing under a streetlamp, deep shadows, venetian-blind light patterns, cigarette-smoke atmosphere, dramatic contrast" },
    { label: "Art style - 1980s airbrush fantasy illustration", prompt: "1980s airbrush fantasy illustration of a warrior woman holding a sword before a glowing castle, glossy airbrushed finish, dramatic clouds, chrome and pastel highlights" },
    { label: "Art style - 1950s Technicolor movie still", prompt: "1950s Technicolor movie still of a smiling woman in a polka-dot dress outside a pastel diner, vivid saturated color, bright studio lighting, classic Hollywood composition" },
    { label: "Art style - 1990s disposable-camera photography", prompt: "1990s disposable-camera photograph of a woman laughing at a backyard barbecue, harsh direct flash, slightly washed-out colors, candid snapshot framing, nostalgic point-and-shoot look" },
    { label: "Art style - Victorian portrait photography", prompt: "Victorian portrait photograph of a woman in a high-collared dress, sepia tones, soft vignette, formal studio pose, aged photographic plate texture" },
    { label: "Art style - 1970s grindhouse movie-poster art", prompt: "1970s grindhouse movie-poster art of a tough woman holding a revolver beside a muscle car, bold painted illustration, explosive background, gritty exploitation-film poster composition" },

    // =================================
    // OUTFITS
    // =================================

    { label: "Outfit - Retro roller-disco outfit", prompt: "Photorealistic portrait of a woman wearing a retro roller-disco outfit, a fitted striped crop top, high-waisted athletic shorts, knee-high tube socks, and vintage quad roller skates, at a roller rink under disco lights" },
    { label: "Outfit - Space-age mod fashion", prompt: "Photorealistic portrait of a woman wearing space-age mod fashion, a metallic silver A-line minidress, white knee-high go-go boots, and oversized geometric earrings, in a retro-futuristic room" },
    { label: "Outfit - 1980s aerobics outfit", prompt: "Photorealistic portrait of a woman wearing a 1980s aerobics outfit, a brightly colored leotard, contrasting leggings, scrunched leg warmers, and a terrycloth headband, in a bright fitness studio" },
    { label: "Outfit - Vintage bowling uniform", prompt: "Photorealistic portrait of a woman wearing a vintage bowling uniform, a two-tone button-up bowling shirt and skirt, holding a bowling ball at a retro bowling alley" },
    { label: "Outfit - Mechanic's coveralls", prompt: "Photorealistic portrait of a woman wearing mechanic's coveralls tied around her waist over a tank top, holding a wrench in an auto repair garage" },
    { label: "Outfit - 1990s grunge outfit", prompt: "Photorealistic portrait of a woman wearing a 1990s grunge outfit, ripped jeans and a flannel shirt over a band tee, in a dim record store" },
    { label: "Outfit - Victorian traveling dress", prompt: "Photorealistic portrait of a woman wearing a Victorian traveling dress with a fitted jacket and long skirt, standing on a vintage train platform with a leather suitcase" },
    { label: "Outfit - Retro flight-attendant uniform", prompt: "Photorealistic portrait of a woman wearing a sleek retro flight-attendant uniform with a scarf and pillbox hat, standing in a 1960s airplane cabin" },
    { label: "Outfit - Futuristic racing suit", prompt: "Photorealistic portrait of a woman wearing a futuristic racing suit with stitched patches, a helmet under one arm, standing beside a sleek race car" },

    // =================================
    // SUBJECTS
    // =================================

    { label: "Subject - Nordic fashion model", prompt: "Photorealistic portrait of a tall, slender woman with platinum-blonde double braids, pale skin, and light blue eyes, soft window light, neutral studio background" },
    { label: "Subject - Retro rockabilly", prompt: "Photorealistic portrait of a woman with jet-black victory rolls, winged eyeliner, and a curvy hourglass figure, wearing a polka-dot dress, retro diner background" },
    { label: "Subject - 1980s fitness instructor", prompt: "Photorealistic portrait of an athletic woman with voluminous curly hair, sun-kissed skin, and a bright smile, wearing colorful workout gear, bright studio light" },
    { label: "Subject - Gothic Victorian", prompt: "Photorealistic portrait of a tall, pale woman with long raven hair, sharp cheekbones, and an enigmatic expression, wearing a dark Victorian dress, moody candlelit room" },
    { label: "Subject - Freckled redhead", prompt: "Photorealistic portrait of a woman with copper-red curls, fair freckled skin, and green eyes, golden-hour light in a meadow" },
    { label: "Subject - Retro-futuristic heroine", prompt: "Photorealistic portrait of an athletic woman with a sharp geometric bob, striking eyes, and an angular silhouette, wearing a futuristic outfit, neon-lit background" },
    { label: "Subject - 1970s bohemian", prompt: "Photorealistic portrait of a woman with long wavy brown hair, warm olive skin, and a relaxed expression, wearing flowing bohemian clothing, warm sunset light outdoors" },

    // =================================
    // ACTIONS
    // =================================

    { label: "Action - Staircase glance", prompt: "Photorealistic photo of a woman looking over her shoulder while climbing a narrow staircase, one hand trailing along the banister, cinematic light from a window above" },
    { label: "Action - Late-night diner", prompt: "Photorealistic photo of a woman leaning across the counter of a late-night diner, resting her chin in one hand while watching the rain outside, fluorescent light, reflections on the wet window" },
    { label: "Action - Reaching for a book", prompt: "Photorealistic photo of a woman standing on tiptoe to reach a book on a high shelf, one arm extended overhead, in a cozy library" },
    { label: "Action - On the convertible hood", prompt: "Photorealistic photo of a woman sitting sideways on the hood of a vintage convertible, one knee bent and the other leg extended toward the pavement, golden-hour light" },
    { label: "Action - Out of the pool", prompt: "Photorealistic photo of a woman stepping out of a swimming pool, both hands gripping the pool edge, wet hair pushed back, bright midday sun" },
    { label: "Action - Broken-down motorcycle", prompt: "Photorealistic photo of a woman kneeling beside a broken-down motorcycle, examining the engine with a wrench in one hand, on a desert roadside" },
    { label: "Action - At the jukebox", prompt: "Photorealistic photo of a woman leaning against a jukebox, one foot crossed over the other, looking toward the camera, in a retro diner" },
    { label: "Action - Windswept rooftop", prompt: "Photorealistic photo of a woman standing on a windswept rooftop, holding her hair away from her face as her clothing moves in the breeze, city skyline at dusk" },
    { label: "Action - Backward chair", prompt: "Photorealistic photo of a woman sitting backward on a wooden chair, forearms resting across the chair back, looking at the camera, soft studio light" },
    { label: "Action - Hallway turn", prompt: "Photorealistic photo of a woman turning suddenly toward the camera in a crowded hallway, candid mid-motion expression, shallow depth of field" },

    // =================================
    // ENVIRONMENTS
    // =================================

    { label: "Environment - Midnight laundromat", prompt: "Photorealistic photo of a woman in a midnight laundromat, rows of chrome washing machines, flickering fluorescent lights, rain on the windows, cinematic mood" },
    { label: "Environment - Desert roadside motel", prompt: "Photorealistic photo of a woman beside a desert roadside motel, weathered stucco walls, a turquoise pool, glowing neon signage at dusk" },
    { label: "Environment - Abandoned greenhouse", prompt: "Photorealistic photo of a woman in an abandoned greenhouse, overgrown vines, broken glass panels, shafts of sunlight through foliage" },
    { label: "Environment - Retro spaceship lounge", prompt: "Photorealistic photo of a woman relaxing in a retro spaceship lounge, curved furniture, panoramic windows, colorful nebulae outside, warm ambient lighting" },
    { label: "Environment - 1980s arcade", prompt: "Photorealistic photo of a woman playing a game in a 1980s arcade, glowing arcade cabinets, patterned carpet, saturated magenta and blue lighting" },
    { label: "Environment - Surreal indoor pool", prompt: "Photorealistic photo of a woman standing in a surreal indoor pool, impossible architecture, pale tile, still water, unsettling symmetry, dreamlike atmosphere" },

    // =================================
    // PHOTOGRAPHIC CONCEPTS
    // =================================

    { label: "Photo concept - Paparazzi candid", prompt: "Paparazzi candid photograph of a woman leaving a restaurant at night, long-lens photograph, spontaneous expression, imperfect framing, background activity" },
    { label: "Photo concept - Vintage Polaroid", prompt: "Vintage Polaroid photograph of a woman smiling at a picnic, soft focus, faded color, slight exposure inconsistencies, instant-film aesthetic" },
    { label: "Photo concept - Flash photography", prompt: "Photograph of a woman at a house party lit by direct on-camera flash, strong foreground exposure, rapid falloff into a darker background" },
    { label: "Photo concept - Magazine cover shoot", prompt: "Magazine cover shoot photograph of a confident woman in stylish clothing, carefully styled editorial composition, polished studio lighting, strong visual hierarchy" },
    { label: "Photo concept - Security camera aesthetic", prompt: "Security camera still of a woman walking through a parking garage, high-angle surveillance viewpoint, washed-out colors, low-resolution analog video texture" },
    { label: "Photo concept - Behind-the-scenes film still", prompt: "Behind-the-scenes film still photograph of an actress between takes on a movie set, candid production photography, natural gestures, subtle film grain" }
];

async function generateBatch() {
    canvas.clear();

    let config = JSON.parse(
        JSON.stringify(pipeline.configuration)
    );

    config.batchCount = 1;
    config.batchSize = 1;
    config.seed = -1;

    // =================================
    // GENERATE
    // =================================

    let count = 0;

    for (const item of thePrompts) {
        count++;

        console.log("Generating " + count + " of " + thePrompts.length + ": " + item.label);
        console.log(item.prompt);

        await pipeline.run({
            configuration: config,
            prompt: item.prompt
        });

        console.log("Completed: " + item.label);
    }

    // =========================================
    // FINISHED
    // =========================================

};

async function runBatch() {
    await generateBatch();
    console.log("Batch Finished!");
}

runBatch();
