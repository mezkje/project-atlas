"""Add importance_score and importance_factors to article_analyses."""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision: str = "003"
down_revision: Union[str, None] = "002"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "article_analyses",
        sa.Column("importance_score", sa.Integer(), nullable=True),
    )
    op.add_column(
        "article_analyses",
        sa.Column(
            "importance_factors",
            postgresql.JSONB(astext_type=sa.Text()),
            nullable=True,
        ),
    )
    op.create_index(
        "ix_article_analyses_importance_score",
        "article_analyses",
        ["importance_score"],
    )


def downgrade() -> None:
    op.drop_index("ix_article_analyses_importance_score", table_name="article_analyses")
    op.drop_column("article_analyses", "importance_factors")
    op.drop_column("article_analyses", "importance_score")
