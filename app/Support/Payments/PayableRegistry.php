<?php

namespace App\Support\Payments;

use App\Contracts\Payable;
use Closure;
use InvalidArgumentException;

/**
 * Item types that modules make payable through the Billing gateways.
 *
 * The built-in types (course, exam, product) are handled by PaymentService
 * itself and never go through the registry, so registering a type can not
 * change how they behave.
 */
class PayableRegistry
{
    /** @var array<string, Closure(): Payable> */
    private array $resolvers = [];

    /** @var array<string, Payable> */
    private array $resolved = [];

    /**
     * @param  Closure(): Payable  $resolver  Lazy, so a module's services are built only when a payment needs them.
     */
    public function register(string $type, Closure $resolver): void
    {
        if (in_array($type, ['course', 'exam', 'product'], true)) {
            throw new InvalidArgumentException("The item type [{$type}] is built in and cannot be registered.");
        }

        $this->resolvers[$type] = $resolver;
        unset($this->resolved[$type]);
    }

    public function has(string $type): bool
    {
        return isset($this->resolvers[$type]);
    }

    public function find(string $type): ?Payable
    {
        if (! $this->has($type)) {
            return null;
        }

        return $this->resolved[$type] ??= ($this->resolvers[$type])();
    }

    /**
     * @return array<int, string>
     */
    public function types(): array
    {
        return array_keys($this->resolvers);
    }
}
