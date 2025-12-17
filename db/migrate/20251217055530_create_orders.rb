class CreateOrders < ActiveRecord::Migration[7.2]
  def change
    create_table :orders do |t|
      t.references :product, null: false, foreign_key: true
      t.string :paypal_order_id
      t.decimal :amount
      t.string :status
      t.string :customer_email

      t.timestamps
    end
  end
end
