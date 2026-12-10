from abc import ABC, abstractmethod


class BaseTool(ABC):
    name: str = 'base_tool'

    @abstractmethod
    def can_handle(self, message: str) -> bool:
        raise NotImplementedError

    @abstractmethod
    def execute(self, message: str) -> str:
        raise NotImplementedError
