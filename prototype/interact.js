const responses = {
    selectedBarriers: [],
    rankedBarriers: [],
};

function validateStep1() {
    const consentChecked = document.getElementById("consent-checkbox").checked;

    if (!consentChecked) {
        alert("Please agree to participate before continuing.");
        return;
    }

    goNext(1);
}

function validateEmotionStep(stepNumber, emotionId, errorId) {
    const emotion = document.getElementById(emotionId).value;
    const error = document.getElementById(errorId);

    if (!emotion) {
        error.textContent = "Please choose one emotion before continuing.";
        return;
    }

    error.textContent = "";
    goNext(stepNumber);
}

function validateStep7() {
    const selectedBehavior = document.querySelector(
        'input[name="behavior"]:checked',
    );
    const whyText = document.getElementById("behavior-why").value.trim();
    const error = document.getElementById("step7-error");

    if (!selectedBehavior) {
        error.textContent = "Please select one main effect before continuing.";
        return;
    }

    if (whyText === "") {
        error.textContent = "Please explain why before continuing.";
        return;
    }

    error.textContent = "";
    goNext(7);
}

function goNext(current) {
    if (current === 2) {
        const checked = document.querySelectorAll(
            'input[name="barrier"]:checked',
        );

        if (checked.length !== 3) {
            alert("Please select exactly 3 barriers.");
            return;
        }

        responses.selectedBarriers = Array.from(checked).map(
            (item) => item.value,
        );
        populateRankOptions();
    }

    if (current === 3) {
        const rank1 = document.getElementById("rank1").value;
        const rank2 = document.getElementById("rank2").value;
        const rank3 = document.getElementById("rank3").value;

        if (!rank1 || !rank2 || !rank3) {
            alert("Please rank all 3 barriers.");
            return;
        }

        if (new Set([rank1, rank2, rank3]).size < 3) {
            alert("Please choose 3 different barriers.");
            return;
        }

        responses.rankedBarriers = [rank1, rank2, rank3];

        document.getElementById("barrier1-label").textContent = rank1;
        document.getElementById("barrier2-label").textContent = rank2;
        document.getElementById("barrier3-label").textContent = rank3;
    }

    const currentStep = document.getElementById(`step${current}`);
    const nextStep = document.getElementById(`step${current + 1}`);

    if (currentStep && nextStep) {
        currentStep.classList.remove("active");
        nextStep.classList.add("active");
        document.getElementById("current-step").textContent = current + 1;
    }
}

function goBack(current) {
    const currentStep = document.getElementById(`step${current}`);
    const prevStep = document.getElementById(`step${current - 1}`);

    if (currentStep && prevStep) {
        currentStep.classList.remove("active");
        prevStep.classList.add("active");
        document.getElementById("current-step").textContent = current - 1;
    }
}

function populateRankOptions() {
    const rankIds = ["rank1", "rank2", "rank3"];

    rankIds.forEach((id) => {
        const select = document.getElementById(id);
        select.innerHTML = '<option value="">Select one</option>';

        responses.selectedBarriers.forEach((barrier) => {
            const option = document.createElement("option");
            option.value = barrier;
            option.textContent = barrier;
            select.appendChild(option);
        });
    });
}

function bindSlider(sliderId, outputId) {
    const slider = document.getElementById(sliderId);
    const output = document.getElementById(outputId);

    if (slider && output) {
        output.textContent = slider.value;
        slider.addEventListener("input", () => {
            output.textContent = slider.value;
        });
    }
}

bindSlider("strength1", "strength1-value");
bindSlider("impact1", "impact1-value");
bindSlider("strength2", "strength2-value");
bindSlider("impact2", "impact2-value");
bindSlider("strength3", "strength3-value");
bindSlider("impact3", "impact3-value");

function handleSubmit() {
    const formUrl =
        "https://docs.google.com/forms/d/e/1FAIpQLSeP86Y76mgLLnGBauBwYW6HzODmQFvohZV8zAsbVmZW3L-GmQ/formResponse";

    const consentChecked = document.getElementById("consent-checkbox").checked;

    const emotion1 = document.getElementById("emotion1").value;
    const strength1 = document.getElementById("strength1").value;
    const impact1 = document.getElementById("impact1").value;

    const emotion2 = document.getElementById("emotion2").value;
    const strength2 = document.getElementById("strength2").value;
    const impact2 = document.getElementById("impact2").value;

    const emotion3 = document.getElementById("emotion3").value;
    const strength3 = document.getElementById("strength3").value;
    const impact3 = document.getElementById("impact3").value;

    const selectedBehavior =
        document.querySelector('input[name="behavior"]:checked')?.value || "";
    const whyText = document.getElementById("behavior-why").value.trim();
    const selectedPriority =
        document.querySelector('input[name="priority"]:checked')?.value || "";

    const payload = {
        "entry.515807713": consentChecked
            ? "I agree to participate in this study."
            : "",
        "entry.1918923516": responses.rankedBarriers[0] || "",
        "entry.124070081": responses.rankedBarriers[1] || "",
        "entry.605024759": responses.rankedBarriers[2] || "",

        "entry.1727272855": emotion1,
        "entry.1109599707": strength1,
        "entry.212687695": impact1,

        "entry.1934725743": emotion2,
        "entry.1305954680": strength2,
        "entry.827971352": impact2,

        "entry.1026969424": emotion3,
        "entry.1479016385": strength3,
        "entry.1397515098": impact3,

        "entry.1062246695": selectedBehavior,
        "entry.1900451948": whyText,
        "entry.1674172514": selectedPriority,
    };
    console.log("Submitting payload:", payload);

    let iframe = document.getElementById("hidden_iframe");
    if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.name = "hidden_iframe";
        iframe.id = "hidden_iframe";
        iframe.style.display = "none";
        document.body.appendChild(iframe);
    }

    const form = document.createElement("form");
    form.action = formUrl;
    form.method = "POST";
    form.target = "hidden_iframe";
    form.style.display = "none";

    Object.entries(payload).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();

    const submitContent = document.getElementById("submit-content");
    const successMessage = document.getElementById("success-message");

    submitContent.style.display = "none";
    successMessage.classList.remove("success-hidden");
    successMessage.classList.add("success-show");

    setTimeout(() => form.remove(), 1000);
}
