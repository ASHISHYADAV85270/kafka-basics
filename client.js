const { Kafka } = require("kafkajs");

exports.kafka = new Kafka({
  clientId: "my-app",
  brokers: ["localhost:9092"],  // ✅ correct
});


/**
 * 
 * 
 * ```
 docker run -p 2181:2181 zookeeper
 
 ```
docker run -d -p 9092:9092 \
-e KAFKA_ZOOKEEPER_CONNECT=192.168.1.43:2181 \
-e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://192.168.1.43:9092 \
-e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 \
confluentinc/cp-kafka:5.5.0
```

node admin.js
node producer.js
node consumer gp-name

 */