# Ehrenfeucht–Fraïssé 게임

# 개요

**Ehrenfeucht–Fraïssé 게임(Ehrenfeucht–Fraïssé game)** 은 두 구조에서 번갈아 원소를 골라, 두 구조를 한정사가 몇 겹인 1차 문장까지 구별할 수 없는지 판정하는 두 사람의 게임이다. 원소가 $1000$ 개인 순서와 $1001$ 개인 순서는 개수의 홀짝이 다르지만, 한정사 몇 겹의 문장으로 이 차이를 적을 수 있는지는 문장을 하나씩 시험해서는 알 수 없다. 이 게임은 그 물음을 한쪽이 이기는 전략이 있는지로 바꾸고, 유한 선형순서에서 원소 개수의 홀짝이 [1차 논리](first-order-logic.md)의 문장으로 적히지 않음을 보인다.

# 직관

유한 선형순서 $L_n=(\lbrace 1,\dots,n\rbrace,\lt)$ 에서 "원소 개수가 짝수다" 를 1차 문장 하나로 적을 수 없음을 보이려 한다. 문장은 무한히 많으므로 하나씩 시험할 수 없다. 그래서 문장마다 원소 개수의 홀짝이 다른 두 순서를 찾아, 그 문장이 두 순서에서 같은 참 거짓을 갖는다는 것을 보인다.

$\exists x\thinspace\exists y\thinspace(x\lt y)$ 처럼 한정사가 두 겹인 문장은 원소 두 개만 골라 그 사이의 순서를 본다. 그래서 $L_4$ 와 $L_5$ 에서 다음 놀이를 한다. 한 사람이 둘 중 아무 순서에서 원소를 하나 고르면 다른 사람이 반대쪽 순서에서 원소를 하나 골라 답하고, 이것을 두 번 한다. 답하는 사람은 고른 원소들의 순서 관계가 양쪽에서 같으면 이긴다.

고르는 사람이 첫 판에 끝이 아닌 원소를 고르면 답하는 사람은 반대쪽에서 끝이 아닌 원소를 고른다. 예를 들어 $L_5$ 의 $3$ 에는 $L_4$ 의 $2$ 로, $L_4$ 의 $3$ 에는 $L_5$ 의 $4$ 로 답한다. 고른 두 원소 모두 아래와 위에 원소가 있으므로, 둘째 판에 한쪽에서 아래 원소를 고르면 반대쪽에서도 아래 원소로, 위 원소를 고르면 위 원소로, 같은 원소를 고르면 같은 원소로 답할 수 있다. 첫 판에 끝 원소를 고르면 같은 쪽 끝 원소로 답하면 되므로, 답하는 사람은 상대가 어떻게 골라도 두 판을 이긴다. 아래의 정리에 따라 한정사가 두 겹 이하인 문장은 $L_4$ 와 $L_5$ 에서 참 거짓이 같다.

# 정의

## 한정사 깊이

1차 논리식 $\varphi$ 의 **한정사 깊이(quantifier rank)** $\mathrm{qr}(\varphi)$ 는 한정사가 겹친 최대 횟수다. 원자식은 $0$ 이고, $\mathrm{qr}(\neg\varphi)=\mathrm{qr}(\varphi)$, $\mathrm{qr}(\varphi\wedge\psi)=\max(\mathrm{qr}(\varphi),\mathrm{qr}(\psi))$, $\mathrm{qr}(\exists x\thinspace\varphi)=\mathrm{qr}(\varphi)+1$ 이다. $\forall x\thinspace\varphi$ 는 $\neg\exists x\thinspace\neg\varphi$ 로 보아 깊이가 $\mathrm{qr}(\varphi)+1$ 이다. 직관 절의 $\exists x\thinspace\exists y\thinspace(x\lt y)$ 는 깊이 $2$ 다.

두 구조 $\mathcal A$, $\mathcal B$ 가 깊이 $k$ 이하인 모든 문장에서 참 거짓이 같으면 $\mathcal A\equiv_k\mathcal B$ 로 쓴다. 모든 $k$ 에서 $\mathcal A\equiv_k\mathcal B$ 인 것이 [모형론](model-theory.md)의 기본 동치(elementary equivalence) $\mathcal A\equiv\mathcal B$ 다.

## 게임

같은 관계 언어 위의 두 구조 $\mathcal A$, $\mathcal B$ 와 자연수 $k$ 에 대해 $k$ 판 **Ehrenfeucht–Fraïssé 게임** $G_k(\mathcal A,\mathcal B)$ 는 Spoiler 와 Duplicator 두 사람이 다음과 같이 한다.

- $i$ 번째 판에 Spoiler 가 $\mathcal A$ 나 $\mathcal B$ 를 하나 골라 그 원소를 하나 고른다. Duplicator 는 다른 구조에서 원소를 하나 고른다. $\mathcal A$ 에서 고른 원소를 $a_i$, $\mathcal B$ 에서 고른 원소를 $b_i$ 라 한다.
- $k$ 판이 끝나면 $a_i\mapsto b_i$ 가 **부분 동형(partial isomorphism)** 일 때 Duplicator 가 이긴다. 부분 동형은 모든 $i,j$ 와 모든 관계 기호 $R$ 에 대해 $a_i=a_j\Leftrightarrow b_i=b_j$ 이고 $R(a_i,a_j,\dots)\Leftrightarrow R(b_i,b_j,\dots)$ 라는 뜻이다.

직관 절의 놀이는 $G_2(L_4,L_5)$ 에서 Spoiler 가 고르고 Duplicator 가 답한 것이다. $\mathcal A=L_4$, $\mathcal B=L_5$ 로 두고 Spoiler 가 $L_5$ 의 $3$ 과 $1$ 을 고르고 Duplicator 가 $L_4$ 의 $2$ 와 $1$ 로 답하면 $a_1=2$, $b_1=3$, $a_2=1$, $b_2=1$ 이다. $2\mapsto 3$, $1\mapsto 1$ 은 같음과 순서를 보존하므로 부분 동형이다.

# 성질

## Ehrenfeucht–Fraïssé 정리

언어가 유한 개의 관계 기호로 이루어지면 다음이 동치다.[^1]

$$
\mathcal A\equiv_k\mathcal B\iff\text{Duplicator 가 }G_k(\mathcal A,\mathcal B)\text{ 의 이기는 전략을 갖는다}
$$

증명은 "이미 고른 $\bar a,\bar b$ 가 깊이 $k$ 이하 논리식에서 같은 참 거짓을 가지면 Duplicator 가 남은 $k$ 판을 이긴다, 그리고 그 역" 에 대한 $k$ 의 귀납이다. 유한 관계 언어에서는 자유변수 $m$ 개, 깊이 $k$ 이하인 논리식이 동치를 무시하고 유한 개이므로, $\bar a$ 가 만족하는 깊이 $k$ 이하 논리식 전체를 그 논리곱 하나 $\chi^k_{\bar a}(\bar x)$ 로 적을 수 있다. Spoiler 가 $a$ 를 고르는 수는 논리식 $\exists x\thinspace\chi^{k-1}\_{\bar a a}(\bar x,x)$ 에 대응하고, Duplicator 가 답할 원소가 있다는 것이 $\mathcal B$ 가 같은 문장을 만족한다는 것이다. 이 대응이 판마다 이어져 양쪽 방향이 증명된다.

## 유한 선형순서

$m,n\ge 2^k$ 이면 $L_m\equiv_k L_n$ 이다.[^1] Duplicator 는 $L_m$ 에 가상의 점 $0$ 과 $m+1$ 을, $L_n$ 에 $0$ 과 $n+1$ 을 처음부터 짝지어 둔다. $i$ 판이 끝난 뒤 고른 원소들과 이 두 점을 순서대로 늘어놓고 이웃한 두 점 사이의 거리를 양쪽에서 비교해, 각 거리가 양쪽에서 같거나 양쪽 모두 $2^{k-i}$ 이상이 되도록 답한다. 처음 거리는 $m+1$ 과 $n+1$ 로 둘 다 $2^k$ 이상이다. 거리가 같은 두 간격에서 Spoiler 가 원소를 고르면 같은 자리로 옮겨 답한다. 거리가 $2^{k-i}$ 이상인 간격 안에서 고르면, 반대쪽 간격도 $2^{k-i}$ 이상이므로 새로 생긴 두 거리를 같게 하거나 둘 다 $2^{k-i-1}$ 이상으로 맞출 수 있다.

따라서 원소 개수가 짝수라는 성질은 유한 선형순서에서 1차 문장으로 적히지 않는다. 깊이 $k$ 인 문장은 깊이 $k+1$ 이하이기도 하므로 $k\ge 1$ 로 둘 수 있다. 깊이가 $k$ 인 문장 $\varphi$ 가 이 성질을 적는다면 $L_{2^k}$ 에서 참이고 $L_{2^k+1}$ 에서 거짓이어야 하는데, 두 순서는 $\equiv_k$ 이므로 그럴 수 없다.

## 무한판 게임과 동형

Spoiler 와 Duplicator 가 판을 끝없이 이어 가는 게임 $G_\omega(\mathcal A,\mathcal B)$ 에서 Duplicator 가 이기는 전략을 가지면, 두 구조가 셀 수 있을 때 $\mathcal A\cong\mathcal B$ 다. Spoiler 가 두 구조의 원소를 번갈아 모두 고르도록 순서를 정하면 $a_i\mapsto b_i$ 가 전단사이고 부분 동형이 된다. 이것이 [Fraïssé 극한](fraisse-limits.md)의 유일성을 보이는 왕복 논법(back-and-forth argument)이다. $(\mathbb Q,\lt)$ 와 $(\mathbb R,\lt)$ 는 둘 다 조밀하고 끝점이 없어, Spoiler 가 고른 점과 같은 순서 위치의 점이 반대쪽에 언제나 있다. 그래서 Duplicator 는 유한 게임뿐 아니라 $G_\omega$ 도 이긴다. 그런데도 두 순서가 동형이 아닌 것은 $G_\omega$ 에서 고르는 원소가 가산 개뿐이라 $\mathbb R$ 을 다 덮지 못하기 때문이다.

# 활용

- 유한 모형론(finite model theory)의 표현력 증명. 유한 구조 위의 성질이 1차 문장으로 적히지 않음을 보이는 표준 방법이다. 선형순서의 홀짝 외에, 유한 그래프의 연결성이 1차 문장으로 적히지 않는다는 것은 게임과, 선형순서의 홀짝으로 바꾸는 환원으로 증명된다.[^1] 이 증명들에서 Duplicator 의 전략은 원소 주변 근방의 모양을 맞추는 것이고, 그 전략을 정리로 만든 것이 [Gaifman 국소성 정리](gaifman-locality-theorem.md)와 Hanf 국소성이다.
- 데이터베이스 질의. 관계 대수(relational algebra)의 질의는 1차 논리식과 표현력이 같으므로, 원소 개수의 홀짝이나 그래프의 도달 가능성을 묻는 질의를 관계 대수로 적을 수 없다.
- 무작위 구조. [1차 논리의 0-1 법칙](first-order-zero-one-law.md)의 확장 공리가 성립하는 두 그래프에서는 Duplicator 가 확장 공리가 주는 점으로 답해 $k$ 판 게임을 이기므로, 두 그래프가 깊이 $k$ 이하 문장에서 참 거짓이 같다는 것을 게임으로도 얻는다. 이때 필요한 것은 점 $k-1$ 개까지의 확장 공리다.
- 다른 논리. 판마다 원소나 집합 가운데 하나를 고르게 하면 단항 2차 논리(monadic second-order logic)의 게임이 되고, 변수 개수를 제한하면 유한 변수 논리의 pebble 게임이 된다.

[^1]: L. Libkin, *Elements of Finite Model Theory*, 3 장. 정리 3.6 이 선형순서의 결과이고, 따름정리 3.19 가 연결성의 환원이다. https://homepages.inf.ed.ac.uk/libkin/fmt/fmt.pdf

# 연관 문서

## 선수지식

- [모형론](model-theory.md)

## 더 알아보기

- [Gaifman 국소성 정리](gaifman-locality-theorem.md)
- [Lindström 정리](lindstrom-theorem.md)

#logic #foundations #computation #combinatorics
