using System.ComponentModel.DataAnnotations;

namespace backend.Entity
{
    public class ProductEntity
    {
        [Key]
        public long Id { get; set; }

        public string Brand { get; set; }

        public string Title { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    }
}
