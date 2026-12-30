(() => {
  const form = document.querySelector("#contact-form");

  if (!form) {
    return;
  }

  const submitButton = form.querySelector(".contact-form__submit");
  const feedback = document.querySelector(".contact-form__feedback");
  const successMessage = feedback.querySelector(".contact-form__feedback-message--success");
  const errorMessage = feedback.querySelector(".contact-form__feedback-message--error");
  const retryButton = feedback.querySelector(".contact-form__retry");
  const stateClasses = ["contact-form--sending", "contact-form--sent", "contact-form--error"];
  const simulationMode = new URLSearchParams(window.location.search).get("simular");
  const controls = Array.from(form.querySelectorAll("input, select, textarea"));
  const descriptions = new Map(
    controls.map((control) => [control, control.getAttribute("aria-describedby")])
  );
  const summary = form.querySelector("#contact-form-error-summary");
  const summaryItems = Array.from(summary.querySelectorAll("[data-summary-for]"));
  let validationBatchPending = false;
  let firstInvalidControl;
  let responseTimer;

  const setState = (state) => {
    stateClasses.forEach((stateClass) => form.classList.remove(stateClass));
    if (state) {
      form.classList.add(`contact-form--${state}`);
    }
  };

  const hideFeedback = () => {
    feedback.setAttribute("hidden", "");
    feedback.classList.remove("contact-form__feedback--success", "contact-form__feedback--error");
    successMessage.setAttribute("hidden", "");
    errorMessage.setAttribute("hidden", "");
    retryButton.setAttribute("hidden", "");
  };

  const showFeedback = (state) => {
    const isSuccess = state === "success";
    const message = isSuccess ? successMessage : errorMessage;

    feedback.classList.remove(
      "contact-form__feedback--success",
      "contact-form__feedback--error",
      "contact-form__feedback--pending"
    );
    feedback.classList.add(`contact-form__feedback--${state}`);
    successMessage.toggleAttribute("hidden", !isSuccess);
    errorMessage.toggleAttribute("hidden", isSuccess);
    retryButton.toggleAttribute("hidden", isSuccess);
    feedback.removeAttribute("hidden");
    message.focus();
  };

  const getErrorMessage = (control) => {
    const errorId = control.getAttribute("aria-errormessage");
    return errorId ? document.getElementById(errorId) : null;
  };

  const getSummaryItem = (control) => summaryItems.find(
    (item) => item.dataset.summaryFor === control.id
  );

  const clearControlError = (control) => {
    control.removeAttribute("aria-invalid");

    const description = descriptions.get(control);
    if (description) {
      control.setAttribute("aria-describedby", description);
    } else {
      control.removeAttribute("aria-describedby");
    }
  };

  const markControlInvalid = (control) => {
    const errorMessage = getErrorMessage(control);
    const summaryItem = getSummaryItem(control);

    if (!errorMessage || !summaryItem) {
      return;
    }

    control.setAttribute("aria-invalid", "true");
    const descriptionIds = (descriptions.get(control) || "").split(/\s+/).filter(Boolean);
    if (!descriptionIds.includes(errorMessage.id)) {
      descriptionIds.push(errorMessage.id);
    }
    control.setAttribute("aria-describedby", descriptionIds.join(" "));
    summaryItem.removeAttribute("hidden");
    summary.removeAttribute("hidden");
  };

  const clearValidationSummary = () => {
    controls.forEach(clearControlError);
    summaryItems.forEach((item) => item.setAttribute("hidden", ""));
    summary.setAttribute("hidden", "");
  };

  const updateControlValidation = (control) => {
    if (!getErrorMessage(control)) {
      return;
    }

    const summaryItem = getSummaryItem(control);
    if (control.validity.valid) {
      clearControlError(control);
      summaryItem.setAttribute("hidden", "");
    } else {
      markControlInvalid(control);
    }

    if (summaryItems.every((item) => item.hidden)) {
      summary.setAttribute("hidden", "");
    }
  };

  form.addEventListener("invalid", (event) => {
    const control = event.target;
    if (!getErrorMessage(control)) {
      return;
    }

    if (!validationBatchPending) {
      validationBatchPending = true;
      firstInvalidControl = control;
      window.setTimeout(() => {
        firstInvalidControl.focus();
        firstInvalidControl = undefined;
        validationBatchPending = false;
      }, 0);
    }

    markControlInvalid(control);
  }, true);

  form.addEventListener("blur", (event) => {
    if (controls.includes(event.target)) {
      updateControlValidation(event.target);
    }
  }, true);
  form.addEventListener("change", (event) => {
    if (controls.includes(event.target)) {
      updateControlValidation(event.target);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (form.classList.contains("contact-form--sending") || form.classList.contains("contact-form--sent")) {
      return;
    }

    clearValidationSummary();
    const isRetry = event.submitter === retryButton;

    setState("sending");
    if (isRetry) {
      errorMessage.setAttribute("hidden", "");
      feedback.classList.remove("contact-form__feedback--error");
      feedback.classList.add("contact-form__feedback--pending");
    } else {
      hideFeedback();
    }
    submitButton.setAttribute("disabled", "");

    const delay = simulationMode === "lento" ? 5000 : 1500;

    responseTimer = window.setTimeout(() => {
      responseTimer = undefined;

      if (simulationMode === "error") {
        setState("error");
        submitButton.removeAttribute("disabled");
        showFeedback("error");
        return;
      }

      setState("sent");
      submitButton.setAttribute("disabled", "");
      showFeedback("success");
    }, delay);
  });

  const resetStateAfterEdit = () => {
    if (form.classList.contains("contact-form--sending")) {
      return;
    }

    setState(undefined);
    hideFeedback();
    submitButton.removeAttribute("disabled");
  };

  form.addEventListener("input", resetStateAfterEdit);
  form.addEventListener("change", resetStateAfterEdit);

  form.addEventListener("reset", () => {
    if (responseTimer !== undefined) {
      window.clearTimeout(responseTimer);
      responseTimer = undefined;
    }

    setState(undefined);
    clearValidationSummary();
    hideFeedback();
    submitButton.removeAttribute("disabled");
  });
})();
