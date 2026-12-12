# 순차 독재

# 개요

**순차 독재(serial dictatorship)** 는 사람들을 한 줄로 세우고, 앞사람부터 남은 물건 가운데 가장 원하는 것을 하나씩 가져가게 하는 배정 규칙이다. 기숙사 방 세 개를 신입생 세 명에게 나눌 때, 둘이 같은 방을 가장 원하면 누가 그 방을 받을지 정해야 한다.

순차 독재는 줄 세우는 순서로 그것을 정하고, 순서를 무작위로 뽑으면 누구도 순서에서 불리하지 않은 확률 배정이 된다.

# 직관

신입생 1, 2, 3 에게 방 a, b, c 를 나눈다. 좋아하는 순서는 다음과 같다.

- 1: a, b, c
- 2: a, b, c
- 3: b, a, c

순서가 1, 2, 3 이면 1 이 a, 2 가 b 를 가져가고 3 은 c 를 받는다. 순서가 3, 1, 2 이면 3 이 b, 1 이 a 를 가져가고 2 가 c 를 받는다. 결과는 순서에 달려 있고, 앞에 선 사람이 유리하다.

여섯 가지 순서를 같은 확률로 뽑으면 1 이 a 를 받는 것은 1 이 2 보다 앞이고 3 이 a 를 가져가지 않는 순서, 곧 1 이 2 보다 앞인 세 순서다. 그래서 1 은 확률 $1/2$ 로 a, $1/6$ 로 b, $1/3$ 로 c 를 받는다. 2 도 같고, 3 은 확률 $2/3$ 로 b, $1/3$ 로 c 를 받는다.

어느 순서에서든 줄의 사람은 자기 차례에 남은 것 가운데 가장 좋은 방을 고르므로, 좋아하는 순서를 거짓으로 알려 얻을 것이 없다.

# 정의

## 배정 문제

**배정 문제(house allocation problem)** 는 사람의 유한집합 $N$, 같은 개수의 물건의 집합 $H$, 사람마다 $H$ 위의 전순서 선호 $\succ_i$ 로 정해진다. 처음 가진 물건은 없다. **배정(allocation)** 은 전단사 $\mu:N\to H$ 다. 직관 절의 문제는 $N=\lbrace 1,2,3\rbrace$, $H=\lbrace a,b,c\rbrace$ 다.

## 순차 독재

순서 $\sigma$, 곧 $N$ 의 원소를 한 줄로 늘어놓은 것이 주어지면, **순차 독재** $\mathrm{SD}\_\sigma$ 는 $k=1,\dots,\lvert N\rvert$ 에 대해 차례로 사람 $\sigma(k)$ 에게 앞사람들이 가져가고 남은 물건 가운데 $\succ_{\sigma(k)}$ 로 가장 좋은 것을 주는 배정이다.

**무작위 순차 독재(random serial dictatorship, RSD)** 는 순서 $\sigma$ 를 $\lvert N\rvert!$ 개 가운데 균등하게 뽑아 $\mathrm{SD}\_\sigma$ 를 쓰는 확률 배정이다. 직관 절의 확률이 RSD 의 확률이다.

# 성질

## 효율성과 전략 무관성

순차 독재의 배정은 Pareto 효율적(Pareto efficient)이다. 누구의 처지도 나쁘게 하지 않고 누군가를 낫게 하는 다른 배정이 없다. 다른 배정이 그렇다면 그 배정에서 처음으로 물건이 달라지는 사람 $\sigma(k)$ 는 남은 것 가운데 가장 좋은 것을 이미 받았으므로 다른 물건이 더 나을 수 없고, 그 사람의 물건이 바뀌면 처지가 나빠진다.

순차 독재는 **전략 무관(strategy-proof)** 하다. 누구도 선호를 거짓으로 신고해 더 좋은 물건을 받을 수 없다는 뜻이다. 사람 $\sigma(k)$ 앞에서 가져간 물건은 그의 신고와 상관없고, 정직하게 신고하면 남은 것 가운데 가장 좋은 것을 받는다.

## 최상위 거래 순환과의 동치

정리(Abdulkadiroğlu–Sönmez, 1998). 무작위 순차 독재는, 사람들에게 물건을 균등하게 무작위로 처음 나눠 준 뒤 [최상위 거래 순환](top-trading-cycles.md)을 돌리는 확률 배정과 같다[^1].

증명의 요지는 순서 $\sigma$ 가 주는 순차 독재 배정마다 그것을 주는 처음 배정의 수가 같다는 것을 보이는 전단사 대응이다.

## 특징짓기

정리(Svensson, 1999). 배정 규칙이 전략 무관하고, 중립적이며, 남의 물건만 바꾸는 거짓 신고가 없으면(nonbossy) 순차 독재다[^2]. 중립적이라는 것은 물건의 이름을 바꾸면 배정도 같이 바뀐다는 뜻이다.

## 확률 배정의 효율성

무작위 순차 독재의 결과는 뽑힌 순서마다 Pareto 효율적이다. 그러나 확률 배정 전체로는, 모두가 1 차 [확률 지배](stochastic-dominance.md)로 더 좋아하는 다른 확률 배정이 있을 수 있다. Bogomolnaia 와 Moulin 은 사람 넷, 물건 넷인 예로 이것을 보이고, 모두가 좋아하는 물건을 같은 속도로 나눠 먹는 확률 직렬 규칙(probabilistic serial rule)을 제안했다[^3].

# 활용

- 기숙사 방, 주차 자리, 수강 신청처럼 처음 가진 몫이 없는 배정에서 추첨 순서로 고르게 하는 방식이 무작위 순차 독재다.
- 처음 가진 방이 있는 사람과 없는 사람이 섞이면 순차 독재와 최상위 거래 순환을 합친 규칙을 쓴다.
- 학교 배정에서 모든 학교가 같은 우선순위를 쓰면 [안정 매칭](stable-matching.md)의 학생 제안 지연 수락과 최상위 거래 순환이 모두 그 우선순위 순서의 순차 독재가 된다.

[^1]: A. Abdulkadiroğlu, T. Sönmez, "Random serial dictatorship and the core from random endowments in house allocation problems", *Econometrica* 66 (1998), 689–701.
[^2]: L.-G. Svensson, "Strategy-proof allocation of indivisible goods", *Social Choice and Welfare* 16 (1999), 557–567.
[^3]: A. Bogomolnaia, H. Moulin, "A new solution to the random assignment problem", *Journal of Economic Theory* 100 (2001), 295–328.

# 연관 문서

## 선수지식

- [최상위 거래 순환](top-trading-cycles.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #algorithms #probability
