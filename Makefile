# Makefile for managing symbolic links for OpenCode commands

# Command name and paths
COMMAND_NAME := coach.md
LOCAL_COMMAND_PATH := $(CURDIR)/commands/$(COMMAND_NAME)
GLOBAL_COMMAND_PATH := $(HOME)/.config/opencode/commands/$(COMMAND_NAME)

install:
	@echo "Installing $(COMMAND_NAME) to OpenCode global commands directory..."
	mkdir -p $(HOME)/.config/opencode/commands
	ln -sf $(LOCAL_COMMAND_PATH) $(GLOBAL_COMMAND_PATH)
	@echo "Command installed at $(GLOBAL_COMMAND_PATH)."

uninstall:
	@echo "Removing $(COMMAND_NAME) from OpenCode global commands directory..."
	[ -L $(GLOBAL_COMMAND_PATH) ] && unlink $(GLOBAL_COMMAND_PATH) || echo "Command $(COMMAND_NAME) not found."
	@echo "Command uninstalled."

.PHONY: install uninstall
