# Solomonoff 귀납

# 개요

**Solomonoff 귀납(Solomonoff induction)** 은 지금까지 본 기호열 다음에 올 기호를, 그 열을 출력하는 모든 프로그램에 짧을수록 큰 무게를 주어 예측하는 방법이다. $0101010101$ 다음에 무엇이 올지 물으면 대부분 $0$ 이라 답하지만, $0101010101$ 로 시작하는 규칙은 끝없이 많고 그 가운데 다음이 $1$ 인 것도 있다. Solomonoff 귀납은 각 규칙을 프로그램으로 적고 길이 $\ell$ 인 프로그램에 사전 무게 $2^{-\ell}$ 을 준 뒤 [Bayes 정리](bayes.md)로 갱신해, 어떤 계산 가능한 규칙이 열을 만들든 예측 오차의 합이 유한하게 한다.

# 직관

열 $0101010101$ 을 보았다. 이 열을 만들 수 있는 규칙으로 " $01$ 을 되풀이한다" 와 " $01$ 을 다섯 번 쓴 뒤 $1$ 만 쓴다" 를 견준다. 두 규칙 모두 지금까지의 열과 맞으므로 열만 보아서는 가를 수 없다.

규칙을 프로그램으로 적으면 길이가 다르다. 앞의 것은 " $01$ 을 되풀이하라" 로 끝나고, 뒤의 것은 거기에 " $5$ 번 뒤에 바꿔라" 와 바꿀 내용이 더 붙는다. 길이가 $\ell$ 인 프로그램에 무게 $2^{-\ell}$ 을 주면, 뒤의 규칙은 덧붙인 비트 수만큼 무게가 줄어든다.

관측이 들어오면 Bayes 정리대로 열과 맞지 않는 프로그램을 지우고 남은 무게로 다음 기호를 투표한다. 다음 기호가 $0$ 이라고 하는 프로그램의 무게 합이 $1$ 이라고 하는 것보다 훨씬 크므로 $0$ 을 예측한다. 열이 실제로 $1$ 만 쓰는 쪽으로 바뀌면 앞의 규칙이 지워지고 뒤의 규칙이 남아, 몇 번 틀린 뒤 예측이 따라간다.

모든 프로그램을 후보로 넣었으므로, 열을 만드는 규칙이 계산 가능하기만 하면 그 규칙은 처음부터 양의 무게를 가진다. 틀릴 때마다 맞는 규칙의 몫이 커지므로 틀리는 횟수에 그 규칙의 길이로 정해지는 상한이 생긴다.

# 정의

## 단조 기계

프로그램 $p$ 를 한 비트씩 읽으며 출력을 한 비트씩 쓰는 Turing 기계를 **단조 기계(monotone machine)** 라 한다. 출력은 무한열일 수도 있다. 다른 모든 단조 기계를 흉내 내는 단조 기계를 보편 단조 기계라 하고 $U$ 로 적는다. $U(p)$ 의 출력이 $x$ 로 시작하면 $U(p)\sqsupseteq x$ 라 적는다.

## 보편 사전분포

유한 이진열 $x$ 에 대해 다음을 **보편 사전분포(universal prior)** 라 한다[^1].

$$
M(x)=\sum_{p}2^{-\vert p\vert}
$$

합은 $U(p)\sqsupseteq x$ 이고 앞부분을 줄이면 이 조건이 깨지는 프로그램 $p$ 전체에 대해 취한다. $M(x)$ 는 무작위 동전으로 프로그램 비트를 뽑아 $U$ 에 넣었을 때 출력이 $x$ 로 시작할 확률이다. 멈추지 않거나 출력을 더 쓰지 않는 프로그램이 있으므로 $M(x0)+M(x1)\le M(x)$ 이고, 이런 함수를 준측도(semimeasure)라 한다.

## 예측

$x$ 다음 기호가 $b$ 일 확률을 다음으로 예측하는 방법을 **Solomonoff 귀납** 이라 한다.

$$
M(b\mid x)=\frac{M(xb)}{M(x)}
$$

직관 절의 열에서 $M(0\mid 0101010101)$ 은 $1$ 에 가깝다. 짧은 프로그램 " $01$ 을 되풀이하라" 가 $M(01010101010)$ 의 대부분을 차지하기 때문이다.

# 성질

## 우월성

정리. 모든 계산 가능한 확률측도 $\mu$ 에 대해, $x$ 에 무관한 상수로 다음이 성립한다[^2].

$$
M(x)\ge 2^{-K(\mu)-c}\thinspace\mu(x)
$$

$K(\mu)$ 는 $\mu$ 를 계산하는 가장 짧은 접두사 없는 프로그램의 길이로, [Kolmogorov 복잡도](kolmogorov-complexity.md)의 접두사 없는 판이다. 증명의 요지는 $\mu$ 를 계산하는 프로그램 뒤에 균등 난수 비트를 $\mu$ 에 따른 표본으로 바꾸는 부분을 붙이면 그 프로그램들이 출력을 $\mu$ 의 분포로 내므로, 이 프로그램들의 무게만으로 $2^{-K(\mu)-c}\mu(x)$ 가 나온다는 것이다.

## Solomonoff 수렴 정리

정리. 이진열이 계산 가능한 측도 $\mu$ 에서 뽑힐 때 다음이 성립한다[^2][^3].

$$
\sum_{n=1}^{\infty}\mathbb E_\mu\Bigl\lbrack\bigl(M(0\mid x_{\lt n})-\mu(0\mid x_{\lt n})\bigr)^2\Bigr\rbrack\le\frac{\ln 2}{2}\bigl(K(\mu)+c\bigr)
$$

$x_{\lt n}$ 은 처음 $n-1$ 개 기호다. 증명의 요지. 각 시각에서 $\mu$ 의 조건부 분포와 $M$ 의 조건부 분포 사이의 [KL divergence](kl-divergence.md)(Kullback–Leibler divergence)를 모두 더하면 결합분포를 조건부 분포의 곱으로 나눈 식에서 $\mathbb E\_\mu\lbrack\ln(\mu(x)/M(x))\rbrack$ 이 되고, 우월성으로 이 값은 $(K(\mu)+c)\ln 2$ 이하다. 이진 분포에서는 [총변동 거리](total-variation-distance.md)의 Pinsker 부등식으로 확률 차이의 제곱이 KL divergence 의 절반 이하다.

합이 유한하므로 $M(0\mid x_{\lt n})-\mu(0\mid x_{\lt n})$ 은 $\mu$ 에 대해 거의 확실히 $0$ 으로 간다. 열을 만드는 규칙을 몰라도 예측이 그 규칙의 조건부 확률로 수렴하고, 오차 제곱의 기대 합은 규칙의 복잡도로 정해진다.

## 계산 불가능성

$M$ 은 아래에서 근사할 수 있다. 모든 프로그램을 번갈아 조금씩 돌리며 출력이 $x$ 로 시작하는 것이 나올 때마다 무게를 더하면 값이 올라가며 $M(x)$ 로 간다. 그러나 언제 충분히 가까워졌는지 알 수 없고, $M$ 은 계산 가능하지 않다[^3]. Kolmogorov 복잡도가 위에서만 근사되는 것과 같은 꼴이다.

# 활용

- 최소 기술 길이 원리(minimum description length principle). 자료를 가장 짧게 적는 모형을 고르는 규칙은 $M$ 의 합에서 가장 큰 항 하나만 남긴 근사다. 계산 가능한 모형족으로 범위를 좁히면 실제 모형 선택에 쓰인다.
- 보편 압축과 예측. 문맥 나무 가중법(context tree weighting)은 유한 차수 Markov 모형 전체에 길이에 따른 사전 무게를 주고 Bayes 혼합으로 다음 비트를 예측하며, $M$ 의 정의에서 프로그램 전체를 Markov 모형족으로 바꾼 계산 가능한 판이다.
- 보편 강화학습 행위자. 환경을 계산 가능한 측도로 두고 $M$ 의 조건부 예측으로 행동의 기대 보상을 계산하는 행위자 AIXI 가 Hutter 의 범용 인공지능 이론의 기준점이다[^4].

[^1]: R. J. Solomonoff, "A formal theory of inductive inference. Part I", *Information and Control* 7 (1964), 1–22.
[^2]: R. J. Solomonoff, "Complexity-based induction systems: comparisons and convergence theorems", *IEEE Transactions on Information Theory* 24 (1978), 422–432.
[^3]: Ming Li, Paul Vitányi, *An Introduction to Kolmogorov Complexity and Its Applications*, 4th ed., Springer, 2019, 4–5 장.
[^4]: Marcus Hutter, *Universal Artificial Intelligence*, Springer, 2005.

# 연관 문서

## 선수지식

- [Bayes 정리](bayes.md)
- [Kolmogorov 복잡도](kolmogorov-complexity.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #information_theory #machine_learning #statistics
