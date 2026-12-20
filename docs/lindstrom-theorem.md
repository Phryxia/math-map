# Lindström 정리

# 개요

**Lindström 정리(Lindström's theorem)** 는 [1차 논리](first-order-logic.md)보다 표현력이 큰 논리는 콤팩트성과 [하향 Löwenheim–Skolem 성질](lowenheim-skolem.md) 가운데 적어도 하나를 잃는다는 정리다. "원소가 유한 개다" 를 쓸 수 있도록 논리를 넓히면, 유한 부분집합마다 모형이 있는데 전체에는 모형이 없는 문장 집합이 생겨 콤팩트성이 깨진다. Lindström 정리는 이런 손실이 넓히는 방법마다 따로 생기는 우연이 아님을 보이고, 두 성질을 함께 지키는 논리 가운데 표현력이 가장 큰 것이 1차 논리라고 정한다.

# 직관

1차 논리에서 문장 $\varphi_{\ge n}$ 을 다음으로 둔다. 이 문장은 "원소가 $n$ 개 이상이다" 를 말한다.

$$
\varphi_{\ge n}=\exists x_1\cdots\exists x_n\thinspace\bigwedge_{i\lt j}x_i\ne x_j
$$

가산 개의 논리식을 한꺼번에 논리합으로 묶는 것을 허용한 논리를 생각한다. 이 논리에서는 "원소가 정확히 $n$ 개다" 를 $n=1,2,3,\dots$ 에 대해 모두 논리합으로 묶어 "원소가 유한 개다" 라는 문장 $\psi$ 하나를 쓸 수 있다. 이제 $\psi$ 와 모든 $\varphi_{\ge n}$ 을 모은 문장 집합을 본다. 그 유한 부분집합에는 $\varphi_{\ge n}$ 이 유한 개만 있으므로 원소가 충분히 많은 유한 구조가 모형이다. 전체 집합은 유한하면서 원소가 모든 $n$ 개 이상인 구조를 요구하므로 모형이 없다. 콤팩트성이 깨졌다.

다른 방향으로 넓힐 수도 있다. "비가산 개의 $x$ 가 성질을 만족한다" 를 뜻하는 한정사 $Q_1$ 을 더하면, 문장 $Q_1x\thinspace(x=x)$ 는 비가산 구조에서만 참이다. 이 문장은 모형이 있지만 가산 모형이 없으므로 하향 Löwenheim–Skolem 성질이 깨졌다.

1차 논리는 두 성질을 모두 갖고, 그 증명은 Löwenheim–Skolem 정리 문서에 있다. 위 두 예는 서로 다른 방향으로 넓혔는데 각자 성질 하나씩을 잃었다. 두 성질을 다 지키면서 1차 논리보다 더 많은 것을 말하는 논리가 있는지 묻는 것이 이 정리의 물음이고, 답은 없다는 것이다.

# 정의

## 추상 논리

**추상 논리(abstract logic)** $\mathcal L$ 은 관계 언어 $\tau$ 마다 문장의 집합 $\mathcal L(\tau)$ 와, $\tau$ 구조 $\mathcal A$ 와 문장 $\varphi$ 사이의 만족 관계 $\mathcal A\models_{\mathcal L}\varphi$ 를 정한 것이다. 이 정리가 다루는 추상 논리는 다음 조건을 만족한다. 이런 논리를 정규 논리(regular logic)라 한다.

- 동형인 두 구조는 같은 문장을 만족한다.
- 언어를 넓혀도 원래 언어의 문장은 참 거짓이 그대로다.
- 부정, 논리곱, 존재 한정사에 닫혀 있다. 부정은 모든 문장 $\varphi$ 에 대해 $\mathcal A\models\varphi$ 일 때 정확히 $\mathcal A\not\models\psi$ 인 문장 $\psi$ 가 있다는 뜻이다.[^1]
- 관계 기호의 이름을 바꿀 수 있고, 정의할 수 있는 부분집합으로 문장을 상대화할 수 있다.

1차 논리는 정규 논리다. 직관 절에서 가산 논리합을 허용한 논리는 흔히 $\mathcal L_{\omega_1\omega}$ 로 쓰고, $Q_1$ 을 더한 논리는 $\mathcal L(Q_1)$ 로 쓴다. 둘 다 정규 논리다.

## 표현력

두 추상 논리 $\mathcal L_1$, $\mathcal L_2$ 에 대해, 모든 언어 $\tau$ 와 모든 $\varphi\in\mathcal L_1(\tau)$ 마다 정확히 같은 $\tau$ 구조에서 참인 $\psi\in\mathcal L_2(\tau)$ 가 있으면 $\mathcal L_1\le\mathcal L_2$ 로 쓰고 $\mathcal L_2$ 의 표현력이 $\mathcal L_1$ 이상이라 한다. 양쪽으로 성립하면 표현력이 같다.

1차 논리를 $\mathrm{FO}$ 로 쓴다. $\mathrm{FO}\le\mathcal L_{\omega_1\omega}$ 이고, $\mathcal L_{\omega_1\omega}$ 의 문장 $\psi$ 와 같은 1차 문장은 없으므로 $\mathcal L_{\omega_1\omega}\le\mathrm{FO}$ 는 성립하지 않는다.

## 두 성질

- 추상 논리 $\mathcal L$ 이 **콤팩트성(compactness)** 을 갖는다는 것은 문장 집합의 유한 부분집합마다 모형이 있으면 전체 집합에도 모형이 있다는 뜻이다.[^1]
- $\mathcal L$ 이 **하향 Löwenheim–Skolem 성질(downward Löwenheim–Skolem property)** 을 갖는다는 것은 모형이 있는 문장이 크기가 가산 이하인 모형도 갖는다는 뜻이다.[^1]

직관 절의 $\mathcal L_{\omega_1\omega}$ 는 콤팩트성이 없고, $\mathcal L(Q_1)$ 은 하향 Löwenheim–Skolem 성질이 없다.

# 성질

## 첫째 정리

$\mathrm{FO}\le\mathcal L$ 인 정규 논리 $\mathcal L$ 이 콤팩트성과 하향 Löwenheim–Skolem 성질을 모두 가지면 $\mathcal L$ 과 $\mathrm{FO}$ 는 표현력이 같다.[^1]

## 증명의 요지

증명은 $\mathcal L$ 의 문장 $\varphi$ 가 1차 문장과 같지 않다고 놓고 모순을 낸다. 언어는 유한 관계 언어로 줄여 생각한다.

1. [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md) 문서대로, 유한 관계 언어에서 한정사 깊이가 $k$ 이하인 1차 문장은 동치를 무시하고 유한 개다. $\varphi$ 의 모형들이 갖는 깊이 $k$ 유형을 모두 논리합으로 묶으면 1차 문장 $\chi_k$ 가 나오고, $\varphi$ 의 모형은 모두 $\chi_k$ 를 만족한다.
2. $\varphi$ 가 $\chi_k$ 와 같지 않으므로 $\chi_k$ 를 만족하면서 $\varphi$ 는 만족하지 않는 구조 $\mathcal B_k$ 가 있다. $\mathcal B_k$ 의 깊이 $k$ 유형은 $\chi_k$ 에 묶인 유형 가운데 하나이므로, 같은 유형을 갖고 $\varphi$ 를 만족하는 구조 $\mathcal A_k$ 가 있다. 그러면 $\mathcal A_k\equiv_k\mathcal B_k$ 이고, Ehrenfeucht–Fraïssé 정리로 $G_k(\mathcal A_k,\mathcal B_k)$ 에서 Duplicator 가 이긴다.
3. 두 구조와 Duplicator 의 전략을 한 구조 안에 함께 적고, $\mathcal L$ 의 문장으로 묘사한다. 판 수에 상한이 없다는 조건을 더한 문장 집합은 유한 부분집합마다 $(\mathcal A_k,\mathcal B_k)$ 가 모형이 되므로, 콤팩트성으로 전체에 모형이 생긴다. 그 모형 안에서 $\varphi$ 를 만족하는 구조와 만족하지 않는 구조 사이에 판 수 제한 없이 이어지는 부분 동형의 족이 생긴다.
4. 하향 Löwenheim–Skolem 성질로 그 상황을 가산 모형으로 줄인다. 가산인 두 구조 사이에 원소를 하나씩 번갈아 짝지어 나가는 Cantor 의 왕복 논법(back-and-forth method)을 쓰면 부분 동형의 족에서 동형사상이 나온다.
5. 두 구조는 동형인데 한쪽은 $\varphi$ 를 만족하고 다른 쪽은 만족하지 않는다. 정규 논리는 동형인 구조에서 같은 문장을 만족하므로 모순이다.

콤팩트성은 3 에서, 하향 Löwenheim–Skolem 성질은 4 에서 쓰인다. 직관 절의 두 논리는 이 가운데 한 단계를 밟을 수 없다.

## 둘째 정리

문장을 효과적으로 다룰 수 있는 정규 논리 $\mathcal L$ 이 $\mathrm{FO}\le\mathcal L$ 이고, 하향 Löwenheim–Skolem 성질을 가지며, 모든 구조에서 참인 문장들의 집합이 열거 가능하면 $\mathcal L$ 과 $\mathrm{FO}$ 는 표현력이 같다.[^1] 첫째 정리의 콤팩트성 자리에 1차 논리의 완전성 정리(completeness theorem)가 주는 성질, 곧 타당한 문장을 기계적으로 나열할 수 있다는 성질이 들어갔다.

## 넓힌 논리들

- $\mathcal L_{\omega_1\omega}$ 는 하향 Löwenheim–Skolem 성질을 갖고 콤팩트성을 잃는다.
- $\mathcal L(Q_1)$ 은 하향 Löwenheim–Skolem 성질을 잃는다.
- 2차 논리(second-order logic)는 "유한하다" 를 문장 하나로 쓸 수 있어 콤팩트성을 잃고, 비가산 구조만 모형으로 갖는 문장이 있어 하향 Löwenheim–Skolem 성질도 잃는다.

# 활용

- 논리를 넓힐 때 무엇을 잃는지 미리 안다. 새 한정사나 무한 논리식을 더한 논리가 1차 논리보다 강하면, 두 성질 가운데 하나는 반드시 성립하지 않는다.
- 1차 논리의 위치를 정한다. 콤팩트성과 하향 Löwenheim–Skolem 성질에 기대는 [모형론](model-theory.md)의 구성(비표준 모형, 가산 모형으로 줄이기)은 1차 논리보다 강한 정규 논리로 옮길 수 없다.
[^1]: nLab, "Lindström's theorem", https://ncatlab.org/nlab/show/Lindstr%C3%B6m%27s%20theorem

# 연관 문서

## 선수지식

- [Löwenheim–Skolem 정리](lowenheim-skolem.md)
- [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations #theorem
