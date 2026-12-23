# 선형 시제 논리

# 개요

**선형 시제 논리(linear temporal logic, LTL)** 는 끝없이 이어지는 실행의 각 시점에 대해 "다음에", "언젠가", "항상", "~할 때까지" 를 말하는 논리다. 요청을 받는 서버에는 요청이 오면 언젠가 응답한다는 요구가 있고, 이 요구는 실행의 한 시점만 보아서는 확인할 수 없다. LTL 은 이런 요구를 식 하나로 적고, 그 식을 오토마타로 바꿔 프로그램의 모든 실행이 요구를 지키는지 기계로 검사한다.

# 직관

서버의 실행을 시점마다 참인 사건의 집합으로 적는다. 사건은 요청 $\mathit{req}$ 과 응답 $\mathit{ack}$ 둘이다. 한 실행이 다음과 같다고 하자.

$$
\sigma=\lbrace\mathit{req}\rbrace,\ \emptyset,\ \lbrace\mathit{ack}\rbrace,\ \lbrace\mathit{req}\rbrace,\ \lbrace\mathit{ack}\rbrace,\ \lbrace\mathit{req}\rbrace,\ \lbrace\mathit{ack}\rbrace,\ \dots
$$

요구는 모든 시점 $i$ 에서, $i$ 에 요청이 있으면 $i$ 이후의 어느 시점 $j$ 에 응답이 있다는 것이다. 시점 $0$ 의 요청은 시점 $2$ 의 응답이 받고, 그 뒤의 요청은 바로 다음 시점의 응답이 받으므로 $\sigma$ 는 요구를 지킨다.

이 문장을 [1차 논리](first-order-logic.md)로 쓰면 시점을 변수로 두고 $\forall i\thinspace(\mathit{req}(i)\to\exists j\thinspace(i\le j\wedge\mathit{ack}(j)))$ 가 된다. LTL 은 시점 변수를 쓰지 않고 "항상" 을 $\mathbf G$, "언젠가" 를 $\mathbf F$ 로 적어 같은 요구를 $\mathbf G(\mathit{req}\to\mathbf F\thinspace\mathit{ack})$ 로 쓴다. 식이 늘 지금 시점에서 앞만 보므로, 식을 읽는 기계도 실행을 앞에서부터 한 번 읽으며 판정할 수 있다.

# 정의

## 문법

원자 명제(atomic proposition)의 유한 집합 $\mathit{AP}$ 위의 LTL 식은 다음 규칙으로 만든다. 각 $p\in\mathit{AP}$ 는 식이고, $\varphi$, $\psi$ 가 식이면 $\neg\varphi$, $\varphi\wedge\psi$, $\mathbf X\varphi$, $\varphi\thinspace\mathbf U\thinspace\psi$ 도 식이다. $\mathbf X$ 는 "다음(next)", $\mathbf U$ 는 "~할 때까지(until)" 를 뜻한다.

## 의미

**실행(trace)** 은 무한열 $\sigma=\sigma_0\sigma_1\sigma_2\cdots$ 이고 각 $\sigma_i$ 는 $\mathit{AP}$ 의 부분집합이다. 시점 $i$ 에서 식이 참이라는 것 $\sigma,i\models\varphi$ 를 다음과 같이 정한다.

- $\sigma,i\models p$ 는 $p\in\sigma_i$ 라는 뜻이다. $\neg$ 와 $\wedge$ 는 명제 논리와 같다.
- $\sigma,i\models\mathbf X\varphi$ 는 $\sigma,i+1\models\varphi$ 라는 뜻이다.
- $\sigma,i\models\varphi\thinspace\mathbf U\thinspace\psi$ 는 어떤 $j\ge i$ 에서 $\sigma,j\models\psi$ 이고 $i\le k\lt j$ 인 모든 $k$ 에서 $\sigma,k\models\varphi$ 라는 뜻이다.

$\sigma,0\models\varphi$ 이면 $\sigma$ 가 $\varphi$ 를 만족한다고 한다. $\mathbf F\varphi$ 는 $\mathit{true}\thinspace\mathbf U\thinspace\varphi$ 의 줄임이고 어느 시점 $j\ge i$ 에서 $\varphi$ 가 참이라는 뜻이다. $\mathbf G\varphi$ 는 $\neg\mathbf F\neg\varphi$ 의 줄임이고 $i$ 이후 모든 시점에서 $\varphi$ 가 참이라는 뜻이다.

직관 절의 $\sigma$ 에는 응답이 끝없이 나오므로 $\mathbf F\thinspace\mathit{ack}$ 는 모든 시점에서 참이다. 그래서 $\mathit{req}\to\mathbf F\thinspace\mathit{ack}$ 도 모든 시점에서 참이고 $\sigma,0\models\mathbf G(\mathit{req}\to\mathbf F\thinspace\mathit{ack})$ 이다. $\neg\mathit{ack}\thinspace\mathbf U\thinspace\mathit{req}$ 는 시점 $0$ 에서 참이고, 첫 응답 전에 요청이 먼저 온다는 뜻이다.

# 성질

## Kamp 정리

자연수 시점 위의 실행에서 LTL 로 적히는 성질은 순서 $\lt$ 와 원자 명제를 술어로 쓰는 1차 문장으로 적히는 성질과 같다.[^1][^2] LTL 에서 1차 논리로는 직관 절처럼 $\mathbf U$ 를 시점 변수 둘의 한정사로 펼치면 된다. 반대 방향이 정리의 내용이고, 1차 논리식이 시점 변수를 몇 개 쓰든 시점 변수 없는 시제 연산자로 바꿀 수 있다는 것이다.

## 표현력의 한계

명제 $p$ 가 짝수 시점마다 참이라는 성질은 LTL 로 적히지 않는다.[^3] Kamp 정리로 이 성질이 1차 문장으로 적히지 않음을 보이면 된다. 1차 문장으로 적히는 언어는 [스타 없는 언어](star-free-languages.md)처럼 같은 낱말을 되풀이한 효과가 언젠가 멈추는데, 짝수 시점을 가리려면 홀짝을 끝없이 번갈아 세야 한다.

## Büchi 오토마타 번역

각 LTL 식 $\varphi$ 에 대해, $\varphi$ 를 만족하는 실행만 받아들이는 [Büchi 오토마타](buchi-automata.md)가 상태 $2^{O(\vert\varphi\vert)}$ 개로 존재한다.[^4] 상태는 $\varphi$ 의 부분식 가운데 지금 시점에서 참이라고 추측한 것들의 집합이다. 전이는 다음 등식이 시점마다 맞게 추측을 이어 가도록 정한다.

$$
\varphi\thinspace\mathbf U\thinspace\psi\equiv\psi\vee\bigl(\varphi\wedge\mathbf X(\varphi\thinspace\mathbf U\thinspace\psi)\bigr)
$$

이 등식만으로는 $\psi$ 를 끝없이 미루는 실행을 막지 못한다. 그래서 $\mathbf U$ 부분식마다 $\psi$ 가 참이거나 $\varphi\thinspace\mathbf U\thinspace\psi$ 를 추측하지 않은 상태들을 수용 집합으로 두고, 받아들이는 실행이 수용 집합 하나하나를 무한히 자주 지나게 한다. 이렇게 얻는 것은 수용 집합이 여럿인 일반화 Büchi 오토마타이고, 상태 수에 $\mathbf U$ 부분식의 수를 곱해 보통 Büchi 오토마타로 바꾼다.

## 모델 검사의 복잡도

유한 상태 시스템의 모든 실행이 LTL 식을 만족하는지 판정하는 문제와 LTL 식을 만족하는 실행이 있는지 판정하는 문제는 둘 다 PSPACE(polynomial space)-완전이다.[^5] 번역한 오토마타는 지수 크기이지만 상태를 하나씩 만들며 언어가 비어 있는지 확인하면 다항 공간으로 충분하다.

# 활용

- 프로그램 검증. 명세 $\varphi$ 의 부정을 Büchi 오토마타로 바꾸고 시스템의 상태 그래프와 곱을 만든 뒤 언어가 비어 있는지 판정한다. 비어 있지 않으면 판정이 찾은 경로와 순환이 명세를 어기는 실행이고, 프로그래머에게 반례로 보여 준다.
- 실행 감시. 실행 중인 프로그램의 기록을 앞에서부터 읽으며 $\mathbf G$ 꼴 안전 성질이 깨지는 첫 시점을 찾는 감시기를 LTL 식에서 자동으로 만든다.
- 반응형 시스템의 합성. 환경이 고르는 입력과 시스템이 고르는 출력이 번갈아 나올 때 모든 입력에 대해 LTL 식을 지키는 시스템을 만드는 문제이고, 결정 문제로는 이중 지수 시간이 걸린다.[^6]

[^1]: J. A. W. Kamp, *Tense Logic and the Theory of Linear Order*, PhD thesis, University of California, Los Angeles (1968).

[^2]: D. Gabbay, A. Pnueli, S. Shelah, J. Stavi, "On the temporal analysis of fairness", *Proceedings of the 7th ACM Symposium on Principles of Programming Languages* (1980), 163–173.

[^3]: P. Wolper, "Temporal logic can be more expressive", Information and Control 56 (1983), 72–99.

[^4]: M. Y. Vardi, P. Wolper, "An automata-theoretic approach to automatic program verification", *Proceedings of the First Symposium on Logic in Computer Science* (1986), 332–344.

[^5]: A. P. Sistla, E. M. Clarke, "The complexity of propositional linear temporal logics", Journal of the ACM 32 (1985), 733–749.

[^6]: A. Pnueli, R. Rosner, "On the synthesis of a reactive module", *Proceedings of the 16th ACM Symposium on Principles of Programming Languages* (1989), 179–190.

# 연관 문서

## 선수지식

- [Büchi 오토마타](buchi-automata.md)

## 더 알아보기

- [계산 나무 논리](computation-tree-logic.md)
- [교대 오토마타](alternating-automata.md)

#computation #logic
